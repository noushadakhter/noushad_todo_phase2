# backend/routes/tasks.py
from datetime import datetime
from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session, select
import auth
import models
import schemas
from db import get_session

router = APIRouter(
    prefix="/api/{user_id}/tasks",
    tags=["tasks"],
    dependencies=[Depends(auth.verify_user_access)],
)


@router.get("", response_model=List[schemas.TaskResponse])
def get_tasks(
    user_id: str,
    session: Session = Depends(get_session),
):
    tasks = session.exec(select(models.Task).where(models.Task.user_id == user_id)).all()
    return tasks


@router.post("", response_model=schemas.TaskResponse, status_code=status.HTTP_201_CREATED)
def create_task(
    user_id: str,
    task: schemas.TaskCreate,
    session: Session = Depends(get_session),
):
    new_task = models.Task(**task.dict(), user_id=user_id)
    session.add(new_task)
    session.commit()
    session.refresh(new_task)
    return new_task


@router.get("/{id}", response_model=schemas.TaskResponse)
def get_task(
    user_id: str,
    id: int,
    session: Session = Depends(get_session),
):
    task = session.exec(
        select(models.Task).where(models.Task.id == id, models.Task.user_id == user_id)
    ).first()
    if not task:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Task not found")
    return task


@router.put("/{id}", response_model=schemas.TaskResponse)
def update_task(
    user_id: str,
    id: int,
    task_update: schemas.TaskUpdate,
    session: Session = Depends(get_session),
):
    task = session.exec(
        select(models.Task).where(models.Task.id == id, models.Task.user_id == user_id)
    ).first()
    if not task:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Task not found")

    update_data = task_update.dict(exclude_unset=True)
    for key, value in update_data.items():
        setattr(task, key, value)
    task.updated_at = datetime.utcnow()

    session.add(task)
    session.commit()
    session.refresh(task)
    return task


@router.delete("/{id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_task(
    user_id: str,
    id: int,
    session: Session = Depends(get_session),
):
    task = session.exec(
        select(models.Task).where(models.Task.id == id, models.Task.user_id == user_id)
    ).first()
    if not task:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Task not found")

    session.delete(task)
    session.commit()


@router.patch("/{id}/complete", response_model=schemas.TaskResponse)
def mark_task_complete(
    user_id: str,
    id: int,
    session: Session = Depends(get_session),
):
    task = session.exec(
        select(models.Task).where(models.Task.id == id, models.Task.user_id == user_id)
    ).first()
    if not task:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Task not found")

    task.completed = True
    task.updated_at = datetime.utcnow()

    session.add(task)
    session.commit()
    session.refresh(task)
    return task
