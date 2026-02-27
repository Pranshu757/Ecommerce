import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom';

const Navbar = ({setsearch}) => {
  const location=useLocation();
  const navigate=useNavigate();
  return (
    <>
      <div className="nav">
        <div
          className="button btn btn-outline-primary mx-3 mt-3"
          onClick={() => {
            setsearch("nature");
            navigate("/");
          }}
        >
          Nature
        </div>
        <div
          className="button btn btn-outline-warning mx-3 mt-3"
          onClick={() => {
            setsearch("travel");
            navigate("/");
          }}
        >
          Travel
        </div>
        <div
          className="button btn btn-outline-info mx-3 mt-3"
          onClick={() => {
            setsearch("city");
            navigate("/");
          }}
        >
          City
        </div>
        <div
          className="button btn btn-outline-primary mx-3 mt-3"
          onClick={() => {
            setsearch("car");
            navigate("/");
          }}
        >
          Car
        </div>
        <div
          className="button btn btn-outline-warning mx-3 mt-3"
          onClick={() => {
            setsearch("animals");
            navigate("/");
          }}
        >
          Animals
        </div>
        <div
          className="button btn btn-outline-primary mx-3 mt-3"
          onClick={() => {
            setsearch("techonology");
            navigate("/");
          }}
        >
          Technology
        </div>
        <div
          className="button btn btn-outline-warning mx-3 mt-3"
          onClick={() => {
            setsearch("fashion");
            navigate("/");
          }}
        >
          Fashion
        </div>
        <div
          className="button btn btn-outline-primary mx-3 mt-3"
          onClick={() => {
            setsearch("business");
            navigate("/");
          }}
        >
          Business & Finance
        </div>
        <div
          className="button btn btn-outline-info mx-3 mt-3"
          onClick={() => {
            setsearch("tokyo");
            navigate("/");
          }}
        >
          Tokyo
        </div>
        <div
          className="button btn btn-outline-warning mx-3 mt-3"
          onClick={() => {
            setsearch("dubai");
            navigate("/");
          }}
        >
          Dubai
        </div>
        {location.pathname === "/saved" ? (
          <div
            className="button btn btn-outline-warning mx-3 mt-3"
            onClick={() => navigate("/")}
          >
            Go To Home
          </div>
        ) : (
          <div
            className="button btn btn-outline-warning mx-3 mt-3"
            onClick={() => navigate("/saved")}
          >
            Saved Images
          </div>
        )}

        {location.pathname == "/" && (
          <div className="mt-4" style={{ width: "700px" }}>
            <input
              type="text"
              className="form-control bg-dark text-light"
              onChange={(e) => setsearch(e.target.value)}
            />
          </div>
        )}
      </div>
    </>
  );
}

export default Navbar