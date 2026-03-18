import { Link } from 'react-router-dom';

const Nav = () => {
    return(
    <nav>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/viewtours">View Tours</Link></li>
          <li><Link to="/addtour">Add a Tour</Link></li>
          <li><Link to="/deletetour">Delete a Tour</Link></li>
          <li><Link to="/updatetour">Update a Tour</Link></li>

        </ul>
    </nav>
    )
}

export default Nav;
