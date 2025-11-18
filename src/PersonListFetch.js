import React, { Component } from "react";
class PersonListFetch extends Component {
    state = {
        persons: []
    };
    componentDidMount() {
        fetch("https://randomuser.me/api/?results=10")
            .then(res => res.json())
            .then(data => {
                this.setState({ persons: data.results });
            });
    }
    render() {
        return (
            <div className="container mt-4">
                <h3>Fetch API Data</h3>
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
export default PersonListFetch;
