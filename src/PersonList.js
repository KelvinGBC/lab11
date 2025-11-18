import React, { Component } from "react";
import axios from "axios";
class PersonList extends Component {
    state = {
        persons: []
    };
    componentDidMount() {
        axios.get("https://randomuser.me/api/?results=10")
            .then(res => {
                const persons = res.data.results;
                this.setState({ persons });
            });
    }
    render() {
        return (
            <div className="container mt-4">
                <h3>Axios Data</h3>
                <div className="row">
                    {this.state.persons.map((p, index) => (
                        <div key={index} className="col-md-3 mb-3">
                            <div className="card p-2">
                                <img src={p.picture.medium} alt="user" />
                                <p><b>Name:</b> {p.name.first} {p.name.last}</p>
                                <p><b>Email:</b> {p.email}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }
}
export default PersonList;
