from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(80), nullable=False)
    lastName = db.Column(db.String(80), nullable=False)
    adress = db.Column(db.String(120), nullable=False)
    city = db.Column(db.String(120), nullable=False)
    country = db.Column(db.String(120), nullable=False)
    phoneNum = db.Column(db.String(120), nullable=False)
    email = db.Column(db.String(120), nullable=False)
    password = db.Column(db.String(120), nullable=False)
    def save(self):
        db.session.add(self)
        db.session.commit()
        
    def delete(self):
        db.session.delete(self)
        db.session.commit()
    
    def __init__(self, name,lastname, adress, city, country, phoneNum, email, password):
        self.name = name
        self.lastName = lastname
        self.adress = adress
        self.city = city
        self.country = country
        self.phoneNum = phoneNum
        self.email = email
        self.password = password
    def to_dict(self):
        return {
            'firstName': self.name,
            'lastName': self.lastName,
            'address': self.adress,
            'city': self.city,
            'country': self.country,
            'phoneNumber': self.phoneNum,
            'email': self.email,
            'password': self.password
            
        }


class Topic(db.Model):
    id = db.Column(db.Integer, primary_key = True)
    title = db.Column(db.String(80), nullable = False)
    description = db.Column(db.Text, nullable = False)
    vote = db.Column(db.Integer, nullable=False)
    downVote = db.Column(db.Integer, nullable = False)
    comments = db.relationship('Comments', backref='topic', lazy=True)
    numOfComment = db.Column(db.Integer, nullable = False)
    subscribers = db.Column(db.Text, nullable = False)
    owner = db.Column(db.Text, nullable = False)
    allowToComment = db.Column(db.Boolean, nullable=False, default=True)
    
    def save(self):
        db.session.add(self)
        db.session.commit()
        
    def delete(self):
        db.session.delete(self)
        db.session.commit()
        
    def update(self, title, description):
        self.title = title
        self.description = description
    
        db.session.commit()
    
    def __init__(self, title, description, owner):
        self.title = title
        self.description = description
        self.vote = 0
        self.downVote = 0
        self.owner = owner
        self.numOfComment = 0
        self.subscribers = ['']
        
class Comments(db.Model):
    id = db.Column(db.Integer, primary_key = True)
    description = db.Column(db.Text, nullable = False)
    vote = db.Column(db.Integer, nullable=False)
    downVote = db.Column(db.Integer, nullable = False)
    topic_id = db.Column(db.Integer, db.ForeignKey('topic.id'), nullable=True)
    user = db.Column(db.Text, nullable = False)

    def save(self):
        db.session.add(self)
        db.session.commit()
    
    def __init__(self, desc, userName, itTopic):
        self.description = desc
        self.user = userName
        self.vote = 0
        self.downVote = 0
        self.topic_id = itTopic
        
    def to_dict(self):
        return {
            'description': self.description,
            'userName': self.user,
            
            
        }