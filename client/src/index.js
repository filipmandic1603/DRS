import 'bootstrap/dist/css/bootstrap.min.css';
import React, { useState, useEffect } from 'react'
import ReactDOM from 'react-dom'
import Navbar from './components/Navbar';
import { BrowserRouter as Router, Route, Switch} from 'react-router-dom'
import HomePage from './components/Home';
import SignUpPage from './components/SignUp';
import LogInPage from './components/LogIn';
import CreateTopic from './components/CreateTopic'
import UserData from './components/UserData';
const App = () => {



    return (
        <Router>
            <div className="app">
                <Navbar />
                <Switch>
                    <Route path='/create_topic'>
                        <CreateTopic/>
                    </Route>
                    <Route path='/login'>
                        <LogInPage/>
                    </Route>
                    <Route path='/signup'>
                        <SignUpPage/>
                    </Route>
                    <Route path='/ChangeDataUser'>
                        <UserData/>
                    </Route>
                    
                    <Route path='/'>
                        <HomePage/>
                    </Route>
                    
                </Switch>
            </div>
        </Router>
    )
}

ReactDOM.render(<App />, document.getElementById('root'))