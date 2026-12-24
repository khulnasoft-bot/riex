import "./attacktree.css"
import React, { Component } from 'react'
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import Taxonomy from "../../components/taxonomy/Taxonomy";
import attacktreedata from "../../data/taxonomy.json"



class Attacktree extends Component {

    constructor(props) {
        super(props);
        this.state = {
            sidebarOpen: false,
        }
        this.handleClick = this.handleClick.bind(this)
    }


    handleClick() {
        this.setState((state) => ({ sidebarOpen: !state.sidebarOpen }));
    }

    render() {
        return (
            
            <div className="home">
                <Topbar handleClickTopbar={this.handleClick} sidebarState={this.state.sidebarOpen}/>

                <div className="container">
                    <Sidebar open={this.state.sidebarOpen} onClose={this.handleClick} />
                    <Taxonomy data={attacktreedata} />
                </div>
            </div>
        )
    }
}

export default Attacktree;
