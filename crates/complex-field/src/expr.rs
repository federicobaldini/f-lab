//! A tiny compiler for complex expressions in one variable `z`.
//!
//! Grammar (precedence from low to high):
//!
//! ```text
//! expr    := term (('+' | '-') term)*
//! term    := unary (('*' | '/') unary | unary)*      -- juxtaposition = implicit '*'
//! unary   := ('-' | '+') unary | power
//! power   := primary ('^' unary)?                    -- right associative: z^-1, 2^z^2
//! primary := number | 'z' | 'i' | 'pi' | 'e' | ident '(' expr ')' | '(' expr ')'
//! ```
//!
//! Implicit multiplication has the same precedence as `*`, so `1/2z` means `(1/2)·z`.
//! Branches are principal: `log` is `Log` with Im ∈ (−π, π], `sqrt(z) = exp(Log z / 2)`,
//! and `a^b = exp(b·Log a)` unless `b` is an integer literal (then exact repeated products).

use special::{gamma, zeta};
use num_complex::Complex64 as C;
use std::fmt;

#[derive(Debug, Clone, PartialEq)]
pub struct CompileError {
    pub message: String,
    /// Byte offset in the source where the error was detected.
    pub position: usize,
}

impl fmt::Display for CompileError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        write!(f, "{} (at position {})", self.message, self.position + 1)
    }
}

impl std::error::Error for CompileError {}

fn err<T>(message: impl Into<String>, position: usize) -> Result<T, CompileError> {
    Err(CompileError { message: message.into(), position })
}

// ───────────────────────────── lexer ─────────────────────────────

#[derive(Debug, Clone, PartialEq)]
enum Tok {
    Num(f64),
    Ident(String),
    Sym(char),
    End,
}

fn lex(src: &str) -> Result<Vec<(Tok, usize)>, CompileError> {
    let bytes = src.as_bytes();
    let mut out = Vec::new();
    let mut i = 0;
    while i < bytes.len() {
        let ch = bytes[i] as char;
        if ch.is_ascii_whitespace() {
            i += 1;
        } else if ch.is_ascii_digit() || (ch == '.' && bytes.get(i + 1).is_some_and(|b| b.is_ascii_digit())) {
            let start = i;
            while i < bytes.len() && (bytes[i].is_ascii_digit() || bytes[i] == b'.') {
                i += 1;
            }
            // Scientific notation: 1e-3, 2.5E4 (but not `2e` followed by an identifier).
            if i < bytes.len() && (bytes[i] == b'e' || bytes[i] == b'E') {
                let mut j = i + 1;
                if j < bytes.len() && (bytes[j] == b'+' || bytes[j] == b'-') {
                    j += 1;
                }
                if j < bytes.len() && bytes[j].is_ascii_digit() {
                    while j < bytes.len() && bytes[j].is_ascii_digit() {
                        j += 1;
                    }
                    i = j;
                }
            }
            let text = &src[start..i];
            match text.parse::<f64>() {
                Ok(v) => out.push((Tok::Num(v), start)),
                Err(_) => return err(format!("invalid number '{text}'"), start),
            }
        } else if ch.is_ascii_alphabetic() || ch == '_' {
            let start = i;
            while i < bytes.len() && (bytes[i].is_ascii_alphanumeric() || bytes[i] == b'_') {
                i += 1;
            }
            out.push((Tok::Ident(src[start..i].to_ascii_lowercase()), start));
        } else if "+-*/^(),".contains(ch) {
            out.push((Tok::Sym(ch), i));
            i += 1;
        } else {
            return err(format!("unexpected character '{ch}'"), i);
        }
    }
    out.push((Tok::End, src.len()));
    Ok(out)
}

// ───────────────────────────── AST ─────────────────────────────

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Func {
    Exp,
    Log,
    Sqrt,
    Sin,
    Cos,
    Tan,
    Sinh,
    Cosh,
    Tanh,
    Asin,
    Acos,
    Atan,
    Gamma,
    Zeta,
    Conj,
    Re,
    Im,
    Abs,
    Arg,
}

impl Func {
    fn from_name(name: &str) -> Option<Func> {
        Some(match name {
            "exp" => Func::Exp,
            "log" | "ln" => Func::Log,
            "sqrt" => Func::Sqrt,
            "sin" => Func::Sin,
            "cos" => Func::Cos,
            "tan" => Func::Tan,
            "sinh" => Func::Sinh,
            "cosh" => Func::Cosh,
            "tanh" => Func::Tanh,
            "asin" => Func::Asin,
            "acos" => Func::Acos,
            "atan" => Func::Atan,
            "gamma" => Func::Gamma,
            "zeta" => Func::Zeta,
            "conj" => Func::Conj,
            "re" => Func::Re,
            "im" => Func::Im,
            "abs" => Func::Abs,
            "arg" => Func::Arg,
            _ => return None,
        })
    }

    #[inline]
    fn apply(self, z: C) -> C {
        match self {
            Func::Exp => z.exp(),
            Func::Log => principal(z).ln(),
            Func::Sqrt => principal(z).sqrt(),
            Func::Sin => z.sin(),
            Func::Cos => z.cos(),
            Func::Tan => z.tan(),
            Func::Sinh => z.sinh(),
            Func::Cosh => z.cosh(),
            Func::Tanh => z.tanh(),
            Func::Asin => z.asin(),
            Func::Acos => z.acos(),
            Func::Atan => z.atan(),
            Func::Gamma => gamma(z),
            Func::Zeta => zeta(z),
            Func::Conj => z.conj(),
            Func::Re => C::new(z.re, 0.0),
            Func::Im => C::new(z.im, 0.0),
            Func::Abs => C::new(z.norm(), 0.0),
            Func::Arg => C::new(principal(z).arg(), 0.0),
        }
    }
}

/// Map a signed zero imaginary part to +0 so that the principal branch is the one
/// with Arg ∈ (−π, π] (the cut (−∞, 0] belongs to the upper side), matching the docs.
#[inline]
fn principal(z: C) -> C {
    if z.im == 0.0 {
        C::new(z.re, 0.0)
    } else {
        z
    }
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
enum BinOp {
    Add,
    Sub,
    Mul,
    Div,
    Pow,
}

#[derive(Debug, Clone)]
enum Node {
    Const(C),
    Z,
    Neg(Box<Node>),
    Bin(BinOp, Box<Node>, Box<Node>),
    Call(Func, Box<Node>),
}

struct Parser {
    toks: Vec<(Tok, usize)>,
    pos: usize,
}

impl Parser {
    fn peek(&self) -> &Tok {
        &self.toks[self.pos].0
    }
    fn at(&self) -> usize {
        self.toks[self.pos].1
    }
    fn bump(&mut self) -> Tok {
        let t = self.toks[self.pos].0.clone();
        if self.pos + 1 < self.toks.len() {
            self.pos += 1;
        }
        t
    }
    fn expect(&mut self, c: char) -> Result<(), CompileError> {
        if *self.peek() == Tok::Sym(c) {
            self.bump();
            Ok(())
        } else {
            err(format!("expected '{c}'"), self.at())
        }
    }

    fn expr(&mut self) -> Result<Node, CompileError> {
        let mut lhs = self.term()?;
        loop {
            let op = match self.peek() {
                Tok::Sym('+') => BinOp::Add,
                Tok::Sym('-') => BinOp::Sub,
                _ => return Ok(lhs),
            };
            self.bump();
            let rhs = self.term()?;
            lhs = Node::Bin(op, Box::new(lhs), Box::new(rhs));
        }
    }

    fn starts_primary(&self) -> bool {
        matches!(self.peek(), Tok::Num(_) | Tok::Ident(_) | Tok::Sym('('))
    }

    fn term(&mut self) -> Result<Node, CompileError> {
        let mut lhs = self.unary()?;
        loop {
            let op = match self.peek() {
                Tok::Sym('*') => {
                    self.bump();
                    BinOp::Mul
                }
                Tok::Sym('/') => {
                    self.bump();
                    BinOp::Div
                }
                _ if self.starts_primary() => BinOp::Mul,
                _ => return Ok(lhs),
            };
            let rhs = self.unary()?;
            lhs = Node::Bin(op, Box::new(lhs), Box::new(rhs));
        }
    }

    fn unary(&mut self) -> Result<Node, CompileError> {
        match self.peek() {
            Tok::Sym('-') => {
                self.bump();
                Ok(Node::Neg(Box::new(self.unary()?)))
            }
            Tok::Sym('+') => {
                self.bump();
                self.unary()
            }
            _ => self.power(),
        }
    }

    fn power(&mut self) -> Result<Node, CompileError> {
        let base = self.primary()?;
        if *self.peek() == Tok::Sym('^') {
            self.bump();
            let exp = self.unary()?;
            return Ok(Node::Bin(BinOp::Pow, Box::new(base), Box::new(exp)));
        }
        Ok(base)
    }

    fn primary(&mut self) -> Result<Node, CompileError> {
        let at = self.at();
        match self.bump() {
            Tok::Num(v) => Ok(Node::Const(C::new(v, 0.0))),
            Tok::Sym('(') => {
                let e = self.expr()?;
                self.expect(')')?;
                Ok(e)
            }
            Tok::Ident(name) => match name.as_str() {
                "z" => Ok(Node::Z),
                "i" => Ok(Node::Const(C::new(0.0, 1.0))),
                "pi" => Ok(Node::Const(C::new(std::f64::consts::PI, 0.0))),
                "e" => Ok(Node::Const(C::new(std::f64::consts::E, 0.0))),
                _ => {
                    let Some(f) = Func::from_name(&name) else {
                        return err(
                            format!("unknown identifier '{name}' (write products explicitly, e.g. 'i*z' or 'i z')"),
                            at,
                        );
                    };
                    if *self.peek() != Tok::Sym('(') {
                        return err(format!("'{name}' must be followed by '('"), self.at());
                    }
                    self.bump();
                    let arg = self.expr()?;
                    self.expect(')')?;
                    Ok(Node::Call(f, Box::new(arg)))
                }
            },
            Tok::End => err("unexpected end of expression", at),
            Tok::Sym(c) => err(format!("unexpected '{c}'"), at),
        }
    }
}

// ───────────────────────────── program ─────────────────────────────

#[derive(Debug, Clone, Copy)]
enum Op {
    Const(C),
    Z,
    Neg,
    Add,
    Sub,
    Mul,
    Div,
    Pow,
    PowI(i32),
    Call(Func),
}

/// Compiled stack-machine program. Evaluation allocates nothing.
#[derive(Debug, Clone)]
pub struct Program {
    ops: Vec<Op>,
    stack_size: usize,
}

/// Division that maps `a/0` (a ≠ 0) to ∞ instead of NaN, so poles colour correctly.
#[inline]
fn div(a: C, b: C) -> C {
    if b.re == 0.0 && b.im == 0.0 {
        if a.re == 0.0 && a.im == 0.0 {
            C::new(f64::NAN, f64::NAN)
        } else {
            C::new(f64::INFINITY, f64::INFINITY)
        }
    } else {
        a / b
    }
}

#[inline]
fn pow(a: C, b: C) -> C {
    if a.re == 0.0 && a.im == 0.0 {
        return if b.re > 0.0 { C::new(0.0, 0.0) } else { C::new(f64::INFINITY, f64::INFINITY) };
    }
    (b * principal(a).ln()).exp()
}

#[inline]
fn powi(a: C, n: i32) -> C {
    if n >= 0 {
        a.powu(n as u32)
    } else {
        div(C::new(1.0, 0.0), a.powu(n.unsigned_abs()))
    }
}

fn is_const(n: &Node) -> Option<C> {
    if let Node::Const(c) = n {
        Some(*c)
    } else {
        None
    }
}

/// Constant folding on the AST.
fn fold(n: Node) -> Node {
    match n {
        Node::Neg(a) => {
            let a = fold(*a);
            match is_const(&a) {
                Some(c) => Node::Const(-c),
                None => Node::Neg(Box::new(a)),
            }
        }
        Node::Bin(op, a, b) => {
            let (a, b) = (fold(*a), fold(*b));
            if let (Some(x), Some(y)) = (is_const(&a), is_const(&b)) {
                return Node::Const(match op {
                    BinOp::Add => x + y,
                    BinOp::Sub => x - y,
                    BinOp::Mul => x * y,
                    BinOp::Div => div(x, y),
                    BinOp::Pow => pow(x, y),
                });
            }
            Node::Bin(op, Box::new(a), Box::new(b))
        }
        Node::Call(f, a) => {
            let a = fold(*a);
            match is_const(&a) {
                Some(c) => Node::Const(f.apply(c)),
                None => Node::Call(f, Box::new(a)),
            }
        }
        other => other,
    }
}

/// Emit postfix ops; returns the stack depth needed for this subtree.
fn emit(n: &Node, ops: &mut Vec<Op>) -> usize {
    match n {
        Node::Const(c) => {
            ops.push(Op::Const(*c));
            1
        }
        Node::Z => {
            ops.push(Op::Z);
            1
        }
        Node::Neg(a) => {
            let d = emit(a, ops);
            ops.push(Op::Neg);
            d
        }
        Node::Call(f, a) => {
            let d = emit(a, ops);
            ops.push(Op::Call(*f));
            d
        }
        Node::Bin(BinOp::Pow, a, b) => {
            if let Some(c) = is_const(b) {
                if c.im == 0.0 && c.re.fract() == 0.0 && c.re.abs() <= 1024.0 {
                    let d = emit(a, ops);
                    ops.push(Op::PowI(c.re as i32));
                    return d;
                }
            }
            let da = emit(a, ops);
            let db = emit(b, ops);
            ops.push(Op::Pow);
            da.max(db + 1)
        }
        Node::Bin(op, a, b) => {
            let da = emit(a, ops);
            let db = emit(b, ops);
            ops.push(match op {
                BinOp::Add => Op::Add,
                BinOp::Sub => Op::Sub,
                BinOp::Mul => Op::Mul,
                BinOp::Div => Op::Div,
                BinOp::Pow => unreachable!(),
            });
            da.max(db + 1)
        }
    }
}

impl Program {
    pub fn compile(source: &str) -> Result<Program, CompileError> {
        if source.trim().is_empty() {
            return err("empty expression", 0);
        }
        let mut p = Parser { toks: lex(source)?, pos: 0 };
        let ast = p.expr()?;
        if *p.peek() != Tok::End {
            return err("unexpected input", p.at());
        }
        let ast = fold(ast);
        let mut ops = Vec::new();
        let stack_size = emit(&ast, &mut ops);
        Ok(Program { ops, stack_size })
    }

    /// Scratch stack of the right size, to be reused across [`Program::eval`] calls.
    pub fn stack(&self) -> Vec<C> {
        Vec::with_capacity(self.stack_size)
    }

    #[inline]
    pub fn eval(&self, z: C, stack: &mut Vec<C>) -> C {
        stack.clear();
        for op in &self.ops {
            match *op {
                Op::Const(c) => stack.push(c),
                Op::Z => stack.push(z),
                Op::Neg => {
                    let a = stack.pop().unwrap();
                    stack.push(-a);
                }
                Op::PowI(n) => {
                    let a = stack.pop().unwrap();
                    stack.push(powi(a, n));
                }
                Op::Call(f) => {
                    let a = stack.pop().unwrap();
                    stack.push(f.apply(a));
                }
                Op::Add | Op::Sub | Op::Mul | Op::Div | Op::Pow => {
                    let b = stack.pop().unwrap();
                    let a = stack.pop().unwrap();
                    stack.push(match *op {
                        Op::Add => a + b,
                        Op::Sub => a - b,
                        Op::Mul => a * b,
                        Op::Div => div(a, b),
                        _ => pow(a, b),
                    });
                }
            }
        }
        stack.pop().unwrap()
    }

    pub fn eval_one(&self, z: C) -> C {
        let mut s = self.stack();
        self.eval(z, &mut s)
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::f64::consts::PI;

    fn ev(src: &str, z: C) -> C {
        Program::compile(src).unwrap_or_else(|e| panic!("{src}: {e}")).eval_one(z)
    }
    fn close(a: C, b: C) -> bool {
        (a - b).norm() < 1e-12 * (1.0 + b.norm())
    }

    #[test]
    fn arithmetic_and_precedence() {
        let z = C::new(1.5, -0.5);
        assert!(close(ev("z^2 + 2z + 1", z), (z + 1.0) * (z + 1.0)));
        assert!(close(ev("-z^2", z), -(z * z)));
        assert!(close(ev("2^3^2", z), C::new(512.0, 0.0)));
        assert!(close(ev("z^-1", z), 1.0 / z));
        assert!(close(ev("(z-1)(z+1)", z), z * z - 1.0));
        assert!(close(ev("3 z i", z), 3.0 * z * C::i()));
        assert!(close(ev("1e-3 z", z), 1e-3 * z));
    }

    #[test]
    fn functions_and_branches() {
        let z = C::new(-1.0, 1e-300);
        assert!(close(ev("log(z)", z), C::new(0.0, PI)));
        assert!(close(ev("exp(i pi)", z), C::new(-1.0, 0.0)));
        assert!(close(ev("sqrt(-4)", z), C::new(0.0, 2.0)));
        assert!(close(ev("conj(z) z", C::new(3.0, 4.0)), C::new(25.0, 0.0)));
        assert!(close(ev("gamma(5)", z), C::new(24.0, 0.0)));
        assert!(close(ev("zeta(2)", z), C::new(std::f64::consts::PI.powi(2) / 6.0, 0.0)));
    }

    #[test]
    fn poles_are_infinite() {
        let w = ev("1/z", C::new(0.0, 0.0));
        assert!(w.re.is_infinite());
    }

    #[test]
    fn constant_folding_and_integer_powers() {
        let p = Program::compile("z^(1+2)").unwrap();
        assert!(matches!(p.ops.as_slice(), [Op::Z, Op::PowI(3)]));
    }

    #[test]
    fn errors() {
        assert!(Program::compile("").is_err());
        assert!(Program::compile("z +").is_err());
        assert!(Program::compile("foo(z)").is_err());
        assert!(Program::compile("sin z").is_err());
        assert!(Program::compile("(z").is_err());
        assert!(Program::compile("z $ 2").is_err());
    }
}
