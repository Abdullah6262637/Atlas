use pyo3::prelude::*;

/// Computes the nth Fibonacci number efficiently in Rust.
#[pyfunction]
fn fast_fibonacci(n: u32) -> PyResult<u64> {
    if n == 0 {
        return Ok(0);
    } else if n == 1 {
        return Ok(1);
    }
    
    let mut a = 0u64;
    let mut b = 1u64;
    for _ in 2..=n {
        let temp = a.checked_add(b).ok_or_else(|| {
            PyErr::new::<pyo3::exceptions::PyOverflowError, _>("Fibonacci calculation overflowed u64")
        })?;
        a = b;
        b = temp;
    }
    Ok(b)
}

/// A Python module implemented in Rust.
#[pymodule]
fn atlas_core(_py: Python, m: &PyModule) -> PyResult<()> {
    m.add_function(wrap_pyfunction!(fast_fibonacci, m)?)?;
    Ok(())
}
