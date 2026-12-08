from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import User
from app.schemas import UserCreate, UserResponse
from app.security import hash_password

from app.dependencies import get_current_user

router = APIRouter(
    prefix="/users",
    tags=["Usuarios"],
    dependencies=[Depends(get_current_user)]
)


# Alta de un nuevo usuario
@router.post("/", response_model=UserResponse, status_code=201)
def create_user(user: UserCreate, db: Session = Depends(get_db)):

    existing_user = db.query(User).filter(User.email == user.email).first()

    if existing_user:
        raise HTTPException(
            status_code=400, detail="El correo electrónico ya está registrado."
        )

    new_user = User(
        name=user.name, email=user.email, password=hash_password(user.password)
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return new_user


# Modificación de un usuario existente
# Modificación de un usuario existente
@router.put("/{id}", response_model=UserResponse)
def update_user(id: int, user: UserCreate, db: Session = Depends(get_db)):

    db_user = db.query(User).filter(User.id == id).first()

    if not db_user:
        raise HTTPException(
            status_code=404,
            detail="Usuario no encontrado."
        )

    existing_user = (
        db.query(User)
        .filter(User.email == user.email, User.id != id)
        .first()
    )

    if existing_user:
        raise HTTPException(
            status_code=400,
            detail="El correo electrónico ya está registrado."
        )

    db_user.name = user.name
    db_user.email = user.email
    db_user.password = hash_password(user.password)

    db.commit()
    db.refresh(db_user)

    return db_user


# Baja de un usuario existente
@router.delete("/{id}")
def delete_user(id: int, db: Session = Depends(get_db)):

    user = db.query(User).filter(User.id == id).first()

    if not user:
        raise HTTPException(status_code=404, detail="Usuario no encontrado.")

    db.delete(user)
    db.commit()

    return {"mensaje": "Usuario eliminado correctamente."}


# Consulta de todos los usuarios
@router.get("/", response_model=list[UserResponse])
def get_users(db: Session = Depends(get_db)):

    return db.query(User).all()


# Consulta de un usuario por ID
@router.get("/{id}", response_model=UserResponse)
def get_user(id: int, db: Session = Depends(get_db)):

    user = db.query(User).filter(User.id == id).first()

    if not user:
        raise HTTPException(status_code=404, detail="Usuario no encontrado.")

    return user


# Búsqueda de usuarios por nombre o correo electrónico
@router.get("/search", response_model=list[UserResponse])
def search_users(q: str, db: Session = Depends(get_db)):

    users = (
        db.query(User)
        .filter(User.name.ilike(f"%{q}%") | User.email.ilike(f"%{q}%"))
        .all()
    )

    return users
