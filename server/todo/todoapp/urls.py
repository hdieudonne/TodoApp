

from django.urls import path
from .views import TodoListView,TodoDetailView

urlpatterns = [
     path('todos/', TodoListView.as_view(), name='todo-list'),

    # View, update, delete, toggle a single todo by ID
    path('todos/<int:pk>/', TodoDetailView.as_view(), name='todo-detail'),

    # Optional separate URL for toggle (if you prefer explicit route)
    # path('todos/<int:pk>/toggle/', TodoToggleView.as_view(), name='todo-toggle'),
  
]
