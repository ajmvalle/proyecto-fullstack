from fastapi import APIRouter, Depends, HTTPException, Response
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import User
from app.schemas import UserLogin, UserResponse
from app.security import (
    verify_password,
    create_access_token,
    ACCESS_TOKEN_EXPIRE_MINUTES
)
from app.dependencies import get_current_user

router = APIRouter(
    prefix="/auth",
    tags=["Autenticación"]
)


# Inicio de sesión de usuario
@router.post("/login", response_model=UserResponse)
def login(
    data: UserLogin,
    response: Response,
    db: Session = Depends(get_db)
):

    user = db.query(User).filter(
        User.email == data.email
    ).first()

    if not user or not verify_password(
        data.password, user.password
    ):
        raise HTTPException(
            status_code=401,
            detail="Credenciales incorrectas."
        )

    token = create_access_token(user.id)

    response.set_cookie(
        key="access_token",
        value=token,
        httponly=True,
        secure=False,
        samesite="lax",
        max_age=ACCESS_TOKEN_EXPIRE_MINUTES * 60,
        path="/"
    )

    return user


# Consulta del usuario autenticado
@router.get("/me", response_model=UserResponse)
def me(user: User = Depends(get_current_user)):

    return user

# Cierre de sesión de usuario
@router.post("/logout")
def logout(response: Response):

    response.delete_cookie(
        key="access_token",
        path="/"
    )

    return {"mensaje": "Sesión cerrada correctamente."}

