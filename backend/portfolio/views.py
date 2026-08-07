from django.shortcuts import render
from .forms import ContactForm

PROJECTS = [
    {
        'title': 'Flowboard',
        'category': 'Full Stack',
        'summary': 'A focused workspace for shipping projects with more clarity.',
        'stack': ['JavaScript', 'Node.js', 'SQL'],
        'preview': 'assets/preview-flowboard.svg',
    },
    {
        'title': 'Insight AI',
        'category': 'AI/ML',
        'summary': 'Turn raw business data into answers your team can act on.',
        'stack': ['Python', 'AI/ML', 'SQL'],
        'preview': 'assets/preview-ai.svg',
    },
    {
        'title': 'Campus Connect',
        'category': 'Java',
        'summary': 'A student community platform built for events and opportunities.',
        'stack': ['Java', 'Frontend', 'SQL'],
        'preview': 'assets/preview-campus.svg',
    },
]

SKILLS = [
    {'title': 'Frontend', 'description': 'Building clean interfaces with HTML, CSS, and JavaScript.', 'items': ['HTML', 'CSS', 'JavaScript']},
    {'title': 'Backend', 'description': 'Creating reliable services with Python and Django.', 'items': ['Python', 'Django', 'REST APIs']},
    {'title': 'Data', 'description': 'Organising information into useful, structured experiences.', 'items': ['SQL', 'PostgreSQL', 'Data Modelling']},
]


def home(request):
    return render(request, 'portfolio/index.html', {'projects': PROJECTS})


def about(request):
    return render(request, 'portfolio/about.html', {'skills': SKILLS})


def projects(request):
    return render(request, 'portfolio/projects.html', {'projects': PROJECTS})


def skills(request):
    return render(request, 'portfolio/skills.html', {'skills': SKILLS})


def contact(request):
    success = False
    if request.method == 'POST':
        form = ContactForm(request.POST)
        if form.is_valid():
            success = True
            form = ContactForm()
    else:
        form = ContactForm()
    return render(request, 'portfolio/contact.html', {'form': form, 'success': success})
