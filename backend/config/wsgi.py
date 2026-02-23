import os
from django.core.wsgi import get_wsgi_application

# Tell Django to use our development settings
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings.development')

# This is the "application" attribute the error was complaining about
application = get_wsgi_application()