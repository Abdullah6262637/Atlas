import argparse
import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Atlas Browser Backend", version="1.0.0")

# Enable CORS for React frontend calls
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict to app window origin
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Attempt to load the Rust accelerated module, fallback to Python mock if not compiled
try:
    import atlas_core
    RUST_AVAILABLE = True
    print("Successfully loaded native Rust acceleration module: 'atlas_core'.")
except ImportError:
    RUST_AVAILABLE = False
    print("Warning: Native Rust module 'atlas_core' not found. Falling back to Python implementation.")
    
    # Python fallback implementation of Fibonacci
    class MockRustCore:
        @staticmethod
        def fast_fibonacci(n: int) -> int:
            if n == 0: return 0
            if n == 1: return 1
            a, b = 0, 1
            for _ in range(2, n + 1):
                a, b = b, a + b
            return b
            
    atlas_core = MockRustCore()

@app.get("/api/hello")
async def get_hello():
    # Call the Rust function (or fallback Python implementation)
    fib_result = atlas_core.fast_fibonacci(40)
    
    return {
        "message": "Merhaba! Python arka plan servisi aktif ve çalışıyor.",
        "rust_engine": {
            "active": RUST_AVAILABLE,
            "demo_calculation": f"Fibonacci(40) = {fib_result}",
            "accelerator": "Rust via PyO3" if RUST_AVAILABLE else "Python Emulated"
        }
    }

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Atlas Backend Server")
    parser.add_argument("--port", type=int, default=8000, help="Port to run FastAPI server on")
    args = parser.parse_args()

    print(f"Starting Atlas Backend daemon on port {args.port}...")
    uvicorn.run(app, host="127.0.0.1", port=args.port)
