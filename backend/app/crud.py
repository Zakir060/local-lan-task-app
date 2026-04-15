from sqlalchemy import select
from sqlalchemy.orm import Session

from app import models, schemas


def get_tasks(db: Session):
    return db.execute(select(models.Task).order_by(models.Task.created_at.desc())).scalars().all()


def create_task(db: Session, payload: schemas.TaskCreate):
    task = models.Task(title=payload.title.strip())
    db.add(task)
    db.commit()
    db.refresh(task)
    return task


def update_task(db: Session, task_id: int, payload: schemas.TaskUpdate):
    task = db.get(models.Task, task_id)
    if not task:
        return None

    if payload.title is not None:
        task.title = payload.title.strip()
    if payload.is_done is not None:
        task.is_done = payload.is_done

    db.commit()
    db.refresh(task)
    return task


def delete_task(db: Session, task_id: int):
    task = db.get(models.Task, task_id)
    if not task:
        return False
    db.delete(task)
    db.commit()
    return True
