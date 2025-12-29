from django.shortcuts import render, redirect, get_object_or_404
from django.contrib import messages
from django.db.models import Q
from .models import Task


def task_list(request):
    """
    Display list of all tasks with filtering and search
    """
    tasks = Task.objects.all()
    
    # Filter by status
    status_filter = request.GET.get('status')
    if status_filter:
        tasks = tasks.filter(status=status_filter)
    
    # Filter by priority
    priority_filter = request.GET.get('priority')
    if priority_filter:
        tasks = tasks.filter(priority=priority_filter)
    
    # Search functionality
    search_query = request.GET.get('search')
    if search_query:
        tasks = tasks.filter(
            Q(title__icontains=search_query) | 
            Q(description__icontains=search_query)
        )
    
    # Statistics
    stats = {
        'total': Task.objects.count(),
        'todo': Task.objects.filter(status='todo').count(),
        'in_progress': Task.objects.filter(status='in_progress').count(),
        'completed': Task.objects.filter(status='completed').count(),
    }
    
    context = {
        'tasks': tasks,
        'stats': stats,
        'status_filter': status_filter,
        'priority_filter': priority_filter,
        'search_query': search_query,
    }
    return render(request, 'tasks/task_list.html', context)


def task_detail(request, pk):
    """
    Display detailed view of a single task
    """
    task = get_object_or_404(Task, pk=pk)
    context = {'task': task}
    return render(request, 'tasks/task_detail.html', context)


def task_create(request):
    """
    Create a new task
    """
    if request.method == 'POST':
        title = request.POST.get('title')
        description = request.POST.get('description')
        priority = request.POST.get('priority')
        status = request.POST.get('status')
        due_date = request.POST.get('due_date')
        
        if title:
            task = Task.objects.create(
                title=title,
                description=description,
                priority=priority,
                status=status,
                due_date=due_date if due_date else None
            )
            messages.success(request, f'Task "{task.title}" created successfully!')
            return redirect('task_detail', pk=task.pk)
        else:
            messages.error(request, 'Title is required!')
    
    context = {
        'priority_choices': Task.PRIORITY_CHOICES,
        'status_choices': Task.STATUS_CHOICES,
    }
    return render(request, 'tasks/task_create.html', context)


def task_update(request, pk):
    """
    Update an existing task
    """
    task = get_object_or_404(Task, pk=pk)
    
    if request.method == 'POST':
        task.title = request.POST.get('title')
        task.description = request.POST.get('description')
        task.priority = request.POST.get('priority')
        task.status = request.POST.get('status')
        due_date = request.POST.get('due_date')
        task.due_date = due_date if due_date else None
        
        if task.title:
            task.save()
            messages.success(request, f'Task "{task.title}" updated successfully!')
            return redirect('task_detail', pk=task.pk)
        else:
            messages.error(request, 'Title is required!')
    
    context = {
        'task': task,
        'priority_choices': Task.PRIORITY_CHOICES,
        'status_choices': Task.STATUS_CHOICES,
    }
    return render(request, 'tasks/task_update.html', context)


def task_delete(request, pk):
    """
    Delete a task
    """
    task = get_object_or_404(Task, pk=pk)
    
    if request.method == 'POST':
        task_title = task.title
        task.delete()
        messages.success(request, f'Task "{task_title}" deleted successfully!')
        return redirect('task_list')
    
    context = {'task': task}
    return render(request, 'tasks/task_delete.html', context)


def task_complete(request, pk):
    """
    Mark a task as completed
    """
    task = get_object_or_404(Task, pk=pk)
    task.mark_completed()
    messages.success(request, f'Task "{task.title}" marked as completed!')
    return redirect('task_detail', pk=task.pk)
