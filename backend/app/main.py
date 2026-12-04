from fastapi import FastAPI

from app.routes import users, auth

from fastapi.middleware.cors import CORSMiddleware

from fastapi import Request
from fastapi.responses import JSONResponse

app = FastAPI(title="Mi primera aplicación con FastAPI")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.middleware("http")
async def csrf_protection(request: Request, call_next):

    if request.method in ["POST", "PUT", "PATCH", "DELETE"]:

        origin = request.headers.get("origin")

        allowed_origins = ["http://localhost:5173", "http://localhost:8000"]

        if origin not in allowed_origins:
            return JSONResponse(
                status_code=403, content={"detail": "Origen no permitido."}
            )

    return await call_next(request)


app.include_router(users.router)
app.include_router(auth.router)


# Así se declara la raíz de la aplicación, es decir, la ruta principal.
@app.get("/")
def index():
    return {"message": "Esta es mi primera aplicación con FastAPI, ¡Bienvenido!"}


@app.get("/hola/{nombre}")
def saludar(nombre: str):
    return {"message": f"¡Hola, {nombre}!"}
