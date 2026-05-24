import { useEffect, useState }
from "react";

import axios from "axios";

function MaintenanceRequests() {

  const [requests, setRequests] =
  useState([]);


  // FETCH

  const fetchRequests =
  async ()=>{

    try {

      const user =
      JSON.parse(

        localStorage.getItem("user")
      );


      const res =
      await axios.get(

        `http://localhost:5000/api/maintenance/vendor/${user._id}`
      );


      setRequests(
        res.data
      );

    }

    catch (error) {

      console.log(error);

    }
  };


  useEffect(()=>{

    fetchRequests();

  }, []);


  // RESOLVE

  const resolveRequest =
  async (id)=>{

    try {

      await axios.put(

        `http://localhost:5000/api/maintenance/resolve/${id}`
      );

      alert(
        "Resolved"
      );

      fetchRequests();

    }

    catch (error) {

      console.log(error);

    }
  };


  return (

    <div className="
      min-h-screen
      bg-slate-100
      p-10
    ">

      <h1 className="
        text-4xl
        font-bold
        mb-10
      ">

        Maintenance Requests 🛠️

      </h1>


      <div className="
        grid
        grid-cols-1
        md:grid-cols-2
        gap-8
      ">

        {

          requests.map((request)=>(

            <div
              key={request._id}
              className="
                bg-white
                p-6
                rounded-3xl
                shadow-lg
              "
            >

              <img
                src={`http://localhost:5000/uploads/${request.product?.image}`}
                alt=""
                className="
                  w-full
                  h-[220px]
                  object-cover
                  rounded-2xl
                "
              />


              <h2 className="
                text-2xl
                font-bold
                mt-5
              ">

                {
                  request.product?.title
                }

              </h2>


              <p className="
                mt-3
              ">

                👤
                {
                  request.user?.name
                }

              </p>


              <p className="
                mt-3
                bg-orange-100
                p-4
                rounded-2xl
              ">

                🛠️
                {
                  request.issue
                }

              </p>


              <p className="
                mt-4
                font-bold
              ">

                Status:
                {" "}

                {
                  request.status
                }

              </p>


              {

                request.status
                !==
                "Resolved"

                &&

                <button

                  className="
                    w-full
                    mt-5
                    bg-green-500
                    hover:bg-green-600
                    text-white
                    py-3
                    rounded-2xl
                    font-bold
                  "

                  onClick={()=>

                    resolveRequest(
                      request._id
                    )

                  }
                >

                  Resolve Request

                </button>

              }

            </div>

          ))

        }

      </div>

    </div>
  );
}

export default MaintenanceRequests;