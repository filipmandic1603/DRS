
from datetime import timedelta
from flask import Flask, jsonify, request
from flask_cors import CORS
from flask_restx import Api
from models import Comments, Topic, User, db
from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate
import logging

import os
import threading
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart


app = Flask(__name__)

#app.config['SQLALCHEMY_DATABASE_URI'] = 'mysql+pymysql://root:MySqlPass123@localhost/drs_projekat'
#app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
#DATABASE_URI = "mysql://root:my-secret-pw@mysql/maindb"
DATABASE_URI = "sqlite:///drs.db"
app.config['SQLALCHEMY_DATABASE_URI'] = DATABASE_URI
app.config['SQLALCHEMY_TRACK_MODIFICATIONS']=False

logging.basicConfig(level=logging.DEBUG) 

CORS(app)



db.init_app(app)


#migrate = Migrate(app, db) #tqsd xoav dsyz jlgi
api = Api(app, docs='/docs')



UlogovaniKorisnik = None
smtp_server = 'smtp.gmail.com'
smtp_port = 587   
smtp_username = 'david.02.petrovic@gmail.com'
smtp_password = 'tqsd xoav dsyz jlgi'

def send_mail_to_receiver(sender_email, receiver_email, TopicTitle, topicNewComment):
    try:
    
        message = MIMEMultipart()
        message['From'] = sender_email
        message['To'] = receiver_email
        message['Subject'] = f'Novi komentar na temu : {TopicTitle}'

 
        body = f'{topicNewComment}'
        message.attach(MIMEText(body, 'plain'))

 
        with smtplib.SMTP(smtp_server, smtp_port) as server:
   
            server.starttls()
            
     
            server.login(smtp_username, smtp_password)

     
            server.sendmail(sender_email, receiver_email, message.as_string())

        print(f'Email uspešno poslat na {receiver_email}.')
    except Exception as e:
        print(f'Došlo je do greške prilikom slanja emaila na {receiver_email}: {e}')

def sendMail(receivers, TopicTitle, topicNewComment):
    try:
        sender_email = 'david.02.petrovic@gmail.com'
        
       
        receiver_emails = receivers.split(" ")

 
        threads = []

        for receiver_email in receiver_emails:
          
            thread = threading.Thread(target=send_mail_to_receiver, args=(sender_email, receiver_email, TopicTitle, topicNewComment))
            thread.start()
            threads.append(thread)

    
        for thread in threads:
            thread.join()

        print('Svi emailovi uspešno poslati.')
    except Exception as e:
        print('Došlo je do greške prilikom slanja emailova:', e)

 
@app.route('/api/SignUp', methods=['POST'])
def SignUp():
    
    try:
        data = request.get_json()
        name = data.get('firstName')
        lastName = data.get('lastName')
      
        city = data.get('city')
        country = data.get('country')
        address = data.get('address')
        phoneNum = data.get('phoneNumber')
        email = data.get('email')
        password = data.get('password')
        if(name == "" or lastName == "" or city == "" or country == "" or address == "" or phoneNum == "" or email == "" or password == ""):
            response = {'success': False, 'message': 'Registracija neuspesna', 'error': ['Popunite sva polja!']}
        elif(not email.__contains__('@gmail.com')):
            response = {'success': False, 'message': 'Registracija neuspesna', 'error': ['Unesite validnu E-mail adresu : npr. ime.prezime@gmail.com']}
        elif(not phoneNum.isdigit()):
            response = {'success':False, "error":['Broj telefona ne sme da sadrzi slova i razmake']}
        else:        
            UserExist = User.query.filter_by(email=email).first()
            print(UserExist)
            if(UserExist == None):
                
                newUser = User(name, lastName, address, city, country, phoneNum, email, password)
                newUser.save()
                response = {'success': True, 'message': 'Registracija uspešna'}
                return jsonify(response), 201
            else:
                response = {'success': False, 'message': 'Korisnik sa tim Emailom vec postoji'}
                return jsonify(response), 400
      
    except Exception as e:
        print(e)
        response = {'success': False, 'message': 'Greška prilikom obrade podataka [SignUp]'}

    return jsonify(response)


@app.route('/api/Login', methods=['POST'])
def Login():
    
    try:
        data = request.get_json()
        email = data.get('email')
        password = data.get('password')
        UserExist = User.query.filter_by(email=email).first()
        if(email == "" or password == ""):
             response = {'success': False, 'message': 'Popunite formu', 'error':['Popunite sva polja']}       
        elif(UserExist == None):
            response = {'success': False, 'message': 'Korisnik sa tim Emailom ne postoji', 'error':['Taj E-mail ne postoji, prvo se registrujte']}
        else:
            if(UserExist.password == password):
                
                global UlogovaniKorisnik
                UlogovaniKorisnik = UserExist
                
                response = {'success': True, 'message': 'Uspesno ste se ulogovali'}
                
            else:
                 response = {'success': False, 'message': 'Pogresna lozinka', 'error':['Pogresna lozinka']}
  
     
   
        
      
    except Exception as e:
        print(e)
        response = {'success': False, 'message': 'Greška prilikom obrade podataka [Login]'}

        
    return jsonify(response)


@app.route('/api/Logout', methods=['GET'])
def LogOut():
    try:
        global UlogovaniKorisnik
        print("logout : ")
        print(UlogovaniKorisnik)
        
        if UlogovaniKorisnik is not None:
           
            
            UlogovaniKorisnik = None
            
            print(UlogovaniKorisnik)
            response = {'success': True, 'message': 'Uspesno ste se odjavili'}
        else:
            response = {'success': False, 'message': 'Niste prijavljeni'}
    
    except Exception as e:
       print(e)
       response = {'success': False, 'message': 'Greška prilikom obrade podataka'}

    return response 

@app.route('/api/GetUserData', methods=['GET'])
def GetUserData():
    global UlogovaniKorisnik
    if (not UlogovaniKorisnik == None):
        user = User(UlogovaniKorisnik.name, UlogovaniKorisnik.lastName, UlogovaniKorisnik.adress, UlogovaniKorisnik.city, UlogovaniKorisnik.country, UlogovaniKorisnik.phoneNum, UlogovaniKorisnik.email, UlogovaniKorisnik.password)
        print("getuser")
        print(user)
        user_data = user.to_dict()
        
        return jsonify({"user": user_data})
    else:
        response = {'success': False, 'message': 'Greška prilikom obrade podataka'}
        return jsonify({"user":'NijeUlogovan'})
    return response
@app.route('/api/UpdateUserData', methods=['POST'])
def UpdateUserData():
    
    try:
        data = request.get_json()
        print(data)
        name = data.get('firstName')
        lastName = data.get('lastName')
      
        city = data.get('city')
        country = data.get('country')
        address = data.get('address')
        phoneNum = data.get('phoneNumber')
        email = data.get('email')
        password = data.get('password')
        user = User.query.filter_by(email=email).first()
        print("update")
        print(user)
        if(name == "" or lastName == "" or city == "" or country == "" or address == "" or phoneNum == "" or email == "" or password == ""):
            response = {'success': False, 'message': 'Registracija neuspesna', 'error': ['Popunite sva polja!']}
        elif(not email.__contains__('@gmail.com')):
            response = {'success': False, 'message': 'Registracija neuspesna', 'error': ['Unesite validnu E-mail adresu : npr. ime.prezime@gmail.com']}
        elif(not phoneNum.isdigit()):
            response = {'success':False, "error":['Broj telefona ne sme da sadrzi slova i razmake']}
        else:        
            print("name :", address)
            if(user):
                user.name = name
                user.lastName = lastName
                user.adress = address
                user.city = city
                user.country = country
                user.phoneNumber = phoneNum              
                user.password = password

               
                db.session.commit()
                
                response = {'success': True, 'message': 'Update uspesan'}
                return jsonify(response)
            else:
                response = {'success': False, 'message': 'Korisnik sa tim Emailom ve'}
                return jsonify(response)
    except Exception as e:
        print(e)
        response = {'success': False, 'message': 'Greška prilikom obrade podataka [UpdateUser]'}
    
    return response
@app.route('/api/CreateTopic', methods=['POST'])
def CreateTopic():
    try:
        global UlogovaniKorisnik
        data = request.get_json()
       
        title = data.get('topicName')
        description = data.get('description')
        ExistTopic = Topic.query.filter_by(title=title).first()
        print(data)
        print(title, description)
        if(title == "" or description == ""):
            response = {'success':False, 'message':'Greska, nisu sva polja popunjena', 'error':['Popunite sva polja!']}
        else:
            if(ExistTopic == None):
                newTopic = Topic(title=title, description=description,owner= UlogovaniKorisnik.email)
                newTopic.save()               
                response = {'success': True, 'message': 'Tema uspesno kreirana'}
    except Exception as e:
        print(e)
        response = {'success': False, 'message': 'Greška prilikom obrade podataka [CreateTopic]'}
    
    return response
@app.route('/api/AllTopics', methods=['GET'])
def AllTopics():
    try:
        topicFromDatabase = Topic.query.all()  
        print("iz baze teme",topicFromDatabase)
        AllTopics = []   
       
        for topic in topicFromDatabase:
            AllTopics.append({
                'id': topic.id,
                'title': topic.title,
                'description': topic.description,
                'vote':topic.vote,
                'downVote':topic.downVote,
                
                'numOfComment':topic.numOfComment,
                
                'subscribers':topic.subscribers
            
            })

        return jsonify({'topics': AllTopics})
       
        
        
    except Exception as e:
        print(e)
        response = jsonify({'success': False, 'message': 'Greška prilikom obrade podataka [CreateTopic]'})

    return response
#IdTopic
@app.route('/api/UserSubscribe', methods=['POST'])
def UserSubscribe():
    try:
        global UlogovaniKorisnik
        data = request.get_json()
        if(not UlogovaniKorisnik == None):
            topicID = data.get('IdTopic')
       
            user = User(UlogovaniKorisnik.name, UlogovaniKorisnik.lastName, UlogovaniKorisnik.adress, UlogovaniKorisnik.city, UlogovaniKorisnik.country, UlogovaniKorisnik.phoneNum, UlogovaniKorisnik.email, UlogovaniKorisnik.password)
        
            topic = Topic.query.filter_by(id=topicID).first()
            if(user.email not in topic.subscribers):
                topic.subscribers = topic.subscribers + " " + user.email
                db.session.commit()
                print(topic.subscribers)
                response = jsonify({'success': True, 'message': 'Uspesno ste se subs'})
            else:
                response = jsonify({'success': False, 'message': 'Vec ste subscraibe-ovani','error':'Vec ste se subscribe-ovali na ovu temu'})
        else:
            response = jsonify({'success': False, 'message': 'niste ulogovani','error':'Da bi ste se subscribovali, morate se prvo ulogovati'})
        
        
    except Exception as e:
        print(e)
        response = jsonify({'success': False, 'message': 'Greška prilikom obrade podataka [CreateTopic]'})

    return response

@app.route('/api/GetComments', methods=['POST'])
def GetComments():
    try:
        
        data = request.get_json()
        idTopic = data.get('IdTopic')
        print("za temu",idTopic)
        
        CommentsFormDatabase = Comments.query.filter_by(topic_id=idTopic).all()  
        print(CommentsFormDatabase)
        comments = [] 
       
        for comment in CommentsFormDatabase:
           
          
                comments.append({
                'id': comment.id,
                'description': comment.description,
                'userName': comment.user,
                'vote':comment.vote,
                'downVote':comment.downVote
               
            })
        
        print("Komentari : ", comments)
        return jsonify({'listcomments':comments, 'success':True}), 200
    except Exception as e:
        print(e)
        response = jsonify({'success': False, 'message': 'Greška prilikom obrade podataka [CreateTopic]'})

    return response


@app.route('/api/PostComment', methods=['POST'])
def postComment():
    try:
        global UlogovaniKorisnik
        print("post")
        data = request.get_json()
        print(data)
        idTopic = data.get('IdTopic')
        description = data.get('description')
        if(UlogovaniKorisnik == None):
            return jsonify({'success': False, 'message': 'Morate biti ulogovani', 'error':'Mora te se prvo ulogovati'})
        print(idTopic, description)
        topic = Topic.query.filter_by(id=idTopic).first()
        if(topic.allowToComment):
            newComment = Comments(description, UlogovaniKorisnik.name, idTopic)
            
            newComment.save()
            response = jsonify({'success': True, 'message': 'Uspesno ostavljen komentar'})
            topic.numOfComment = topic.numOfComment+1
            db.session.commit()
            sendMail(topic.subscribers, topic.title, description)
           
        #topic = Topic.query.filter_by(topicId=idTopic).first()
        else:
            response = jsonify({'success': False, 'message': 'Tema je zatvorena za komentarisanje', 'error':'Tema je trenutno zatvorena za komentarinje'})

       
    except Exception as e:
        print(e)
        response = jsonify({'success': False, 'message': 'Greška prilikom obrade podataka [postComment]'})

    return response



@app.route('/api/VoteTopic', methods=['POST'])
def Vote():
    try:
        data = request.get_json()
        print("vote:",data)
        global UlogovaniKorisnik
        if(UlogovaniKorisnik == None):
            
            response = jsonify({'success': False, 'message': 'Da bi lajkovao mora se prvo ulogovati'})
        else:
            topic = Topic.query.filter_by(id=data.get('IdTopic')).first()
            topic.vote = topic.vote + 1
            db.session.commit()
            response = jsonify({'success': True, 'message': 'Uspesno lajkovano'})
    except Exception as e:
        print(e)
        response = jsonify({'success': False, 'message': 'Greška prilikom obrade podataka [vote]'})

    return response
@app.route('/api/VoteComm', methods=['POST'])
def VoteComm():
    try:
        data = request.get_json()
        print("vote:",data)
        global UlogovaniKorisnik
        if(UlogovaniKorisnik == None):
            
            response = jsonify({'success': False, 'message': 'Da bi lajkovao mora se prvo ulogovati'})
        else:
            comment = Comments.query.filter_by(id=data.get('IdComm')).first()
            comment.vote = comment.vote + 1
            db.session.commit()
            response = jsonify({'success': True, 'message': 'Uspesno lajkovano'})
    except Exception as e:
        print(e)
        response = jsonify({'success': False, 'message': 'Greška prilikom obrade podataka [votecomm]'})

    return response
@app.route('/api/downVoteComm', methods=['POST'])
def downVoteComm():
    try:
        data = request.get_json()
        print("vote:",data)
        global UlogovaniKorisnik
        if(UlogovaniKorisnik == None):
            
            response = jsonify({'success': False, 'message': 'Da bi dislajkovao mora se prvo ulogovati'})
        else:
            comment = Comments.query.filter_by(id=data.get('IdComm')).first()
            comment.downVote = comment.downVote + 1
            db.session.commit()
            response = jsonify({'success': True, 'message': 'Uspesno dislajkovano'})
    except Exception as e:
        print(e)
        response = jsonify({'success': False, 'message': 'Greška prilikom obrade podataka [downvotecomm]'})

    return response

@app.route('/api/downVoteTopic', methods=['POST'])
def downVote():
    try:
        data = request.get_json()
        idToic = data.get('IdTopic')
        print("vote:",idToic)
        global UlogovaniKorisnik
        if(UlogovaniKorisnik == None):
            
            response = jsonify({'success': False, 'message': 'Da bi dislajkovao mora se prvo ulogovati'})
        else:
            topic = Topic.query.filter_by(id=idToic).first()
            topic.downVote = topic.downVote + 1
            db.session.commit()
            response = jsonify({'success': True, 'message': 'Uspesno dislajkovano'})
    except Exception as e:
        print(e)
        response = jsonify({'success': False, 'message': 'Greška prilikom obrade podataka [dwonvote]'})

    return response
@app.route('/api/GetUsersTopics', methods=['GET'])
def GetUsersTopics():
    try:
        global UlogovaniKorisnik
        topicFromDatabase = Topic.query.all()  
        print(topicFromDatabase)
        AllTopics = []   
        for topic in topicFromDatabase:
            if(topic.owner == UlogovaniKorisnik.email):
                 AllTopics.append({
                'id': topic.id,
                'title': topic.title,
                
            })

        print("users topics",AllTopics)
        return jsonify({'usersTopics': AllTopics})
        
    except Exception as e:
        print(e)
        response = jsonify({'success': False, 'message': 'Greška prilikom obrade podataka [GetUsersTopics]'})
    return response
@app.route('/api/disableCom', methods=['POST'])
def disableCom():
    try:
        data = request.get_json()
        print(data)
        idTopic = data.get('IdTopicCom')
        topic = Topic.query.filter_by(id=idTopic).first()
        print(topic.allowToComment)
        if(topic.allowToComment):
           topic.allowToComment = False
           db.session.commit()
           response = jsonify({'success': True, 'message': 'Uspesno'})
        else:
            response = jsonify({'success': False, 'message': 'vec je disable'})
            
    except Exception as e:
        print(e)
        response = jsonify({'success': False, 'message': 'Greška prilikom obrade podataka [disableCom]'})
    return response

@app.route('/api/AllowCom', methods=['POST'])
def allowCom():
    try:
        data = request.get_json()
        print(data)
        idTopic = data.get('IdTopicCom')
        topic = Topic.query.filter_by(id=idTopic).first()
        print(topic.allowToComment)
        if(not topic.allowToComment):
           topic.allowToComment = True
           db.session.commit()
           response = jsonify({'success': True, 'message': 'Uspesno'})
        else:
            response = jsonify({'success': False, 'message': 'vec je otovrena'})
            
    except Exception as e:
        print(e)
        response = jsonify({'success': False, 'message': 'Greška prilikom obrade podataka [disableCom]'})
    return response


@app.route('/api/DeleteTopic', methods=['POST'])
def DeleteTopic():
    try:
        global UlogovaniKorisnik
        data = request.get_json()
        print(data)
        idTopic = data.get('IdTopicCom')
        topic = Topic.query.filter_by(id=idTopic).first()
        if(UlogovaniKorisnik.email == topic.owner):
            topic.delete()
            response = jsonify({'success': True, 'message': 'Uspesno obrisana tema'})
       
    except Exception as e:
        print(e)
        response = jsonify({'success': False, 'message': 'Greška prilikom obrade podataka [DeleteTopic]'})
    return response
@app.route('/api/SearchTopic', methods=['POST'])
def SearchTopic():
    try:
     
        data = request.get_json()
      
        print(data)
        topicName = data.get('topicSearch')
        topicFromDatabase = Topic.query.all()  
        print(topicFromDatabase)
        topicFound = []   
        for topic in topicFromDatabase:
           if(topic.title == topicName):
                topicFound.append({
                'id': topic.id,
                'title': topic.title,
                'description': topic.description,
                'vote':topic.vote,
                'downVote':topic.downVote,
                
                'numOfComment':topic.numOfComment,
                'numOfComment':topic.numOfComment,
                'subscribers':topic.subscribers
               
            })

  
    
        return jsonify({'success':True, 'topicFound': topicFound})
    except Exception as e:
        print(e)
        response = jsonify({'success': False, 'message': 'Greška prilikom obrade podataka [SearchTopic]'})

    return response
@app.route('/api/FilterTopics', methods=['POST'])
def FilterTopics():
    try:
        data = request.get_json()
        topicFilter = data.get('topicSearch')
        topicFound = []

        if topicFilter == 'mostVotes':
            topics = Topic.query.order_by(Topic.vote.desc()).all()
        elif topicFilter == 'mostComments':
            topics = Topic.query.order_by(Topic.numOfComment.desc()).all()
        elif topicFilter == 'mostDownVotes':
            topics = Topic.query.order_by(Topic.downVote.desc()).all()
        else:
            return jsonify({'success': False, 'message': 'Invalid topicSearch value'})

        for topic in topics:
            topicFound.append({
                'id': topic.id,
                'title': topic.title,
                'description': topic.description,
                'vote': topic.vote,
                'downVote': topic.downVote,
                'numOfComment': topic.numOfComment,
                'subscribers': topic.subscribers
            })
     
       
        return jsonify({'success': True, 'topicFound': topicFound})
    except Exception as e:
        print(e)
      
        response = jsonify({'success': False, 'message': 'Greška prilikom obrade podataka [SearchTopic]'})

    return response


@app.route('/api/UsersTopics', methods=['GET'])
def UsersTopics():
    try:
        global UlogovaniKorisnik
        topicFromDatabase = Topic.query.all() 
        print("iz baze teme",topicFromDatabase)
        AllTopics = []   
       
        for topic in topicFromDatabase:                
            if (topic.owner == UlogovaniKorisnik.email):
                AllTopics.append({
                'id': topic.id,
                'title': topic.title,
                'description': topic.description,
                'vote':topic.vote,
                'downVote':topic.downVote,
                
                'numOfComment':topic.numOfComment,
                'numOfComment':topic.numOfComment,
                'subscribers':topic.subscribers
            
            })



        print(AllTopics)
        response = jsonify({'UsersTopics': AllTopics})
         
       
        
        
    except Exception as e:
        print(e)
        response = jsonify({'success': False, 'message': 'Greška prilikom obrade podataka [CreateTopic]'})

    return response

'''
def sendmail():
    subject = "mail"
    body = "test"
    message = Message(subject= subject, body = body, recipient=['petrovic.david98@gmail.com'])
    mail.send(message)
sendmail()
'''
if __name__== '__main__':
   
    with app.app_context():
      db.create_all()


app.run(debug=True, host="0.0.0.0", port=3003)