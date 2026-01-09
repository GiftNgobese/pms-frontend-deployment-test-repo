# How to run the Project

---

The project has two parts.
- The frontend : Next.js
- The backend: Django Rest Framework

---

Download both the frontend and backend to you local machine. The frontend is in the *main* branch while the backend is the the *django/backend* branch. Once they are on your local machine, use the following commands to run the project:

## Backend(DRF) 
Open "*Command Prompt*" or "*git bash terminal*" through *Visual Studio* or an IDE of your choice. Then:

Navigate to the directory where there is the *requirements.txt* file. Once there run the following command to install all the dependancies:

```
pip install - r requirements.txt
```
After it finishes installing, navigate to the WES_PROJECT directory. It might have a slightly different name, but it is the main project directory not the app directory. Once there, run the command:

```
python manage.py runserver
```

If there are no errors then the backend is now up and running. 


## Frontend
Just like you did in the backend, open the terminal of your choice. 

The navigate to the frontend project directory. You will run the following command:

```
npm install
```

After installing all the dependancies, the in the frontend using this command:

```
no run dev
```

If there are not errors, then the front end is running.

The project is now running.

<br/>
Frontend will likely run on the default port *3000*.

<br/>
Frontend will likely run on the default port *8000*.
