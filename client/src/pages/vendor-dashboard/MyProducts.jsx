import { useEffect, useState }
from "react";

import axios from "axios";

function MyProducts() {

  const [products, setProducts] =
  useState([]);

  const [editingId, setEditingId] =
  useState(null);

  const [editData, setEditData] =
  useState({});


  // FETCH PRODUCTS

  const fetchProducts =
  async () => {

    try {

      const user =
      JSON.parse(

        localStorage.getItem("user")
      );


      const res =
      await axios.get(

        `http://localhost:5000/api/products/vendor/${user._id}`
      );


      setProducts(
        res.data
      );

    }

    catch (error) {

      console.log(error);

    }
  };


  useEffect(() => {

    fetchProducts();

  }, []);


  // DELETE

  const deleteProduct =
  async (id) => {

    try {

      await axios.delete(

        `http://localhost:5000/api/products/delete/${id}`
      );

      alert(
        "Product Deleted"
      );

      fetchProducts();

    }

    catch (error) {

      console.log(error);

    }
  };


  // UPDATE

  const updateProduct =
  async (id) => {

    try {

      await axios.put(

        `http://localhost:5000/api/products/update/${id}`,

        editData
      );

      alert(
        "Product Updated"
      );

      setEditingId(null);

      fetchProducts();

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

        My Products 📦

      </h1>


      {/* GRID */}

      <div className="
        grid
        grid-cols-1
        md:grid-cols-3
        gap-8
      ">

        {

          products.map((product)=>(

            <div
              key={product._id}
              className="
                bg-white
                rounded-3xl
                overflow-hidden
                shadow-lg
              "
            >

              {/* IMAGE */}

              <img
                src={`http://localhost:5000/uploads/${product.image}`}
                alt=""
                className="
                  w-full
                  h-[250px]
                  object-cover
                "
              />


              {/* CONTENT */}

              <div className="
                p-5
              ">

                {

                  editingId ===
                  product._id

                  ?

                  <>

                    <input
                      type="text"
                      placeholder="Title"
                      defaultValue={product.title}
                      onChange={(e)=>

                        setEditData({

                          ...editData,

                          title:
                          e.target.value,

                        })

                      }
                      className="
                        w-full
                        border
                        p-3
                        rounded-xl
                        mb-3
                      "
                    />


                    <input
                      type="number"
                      placeholder="Rent"
                      defaultValue={product.monthlyRent}
                      onChange={(e)=>

                        setEditData({

                          ...editData,

                          monthlyRent:
                          e.target.value,

                        })

                      }
                      className="
                        w-full
                        border
                        p-3
                        rounded-xl
                        mb-3
                      "
                    />


                    <button
                      className="
                        w-full
                        bg-green-500
                        text-white
                        py-3
                        rounded-xl
                      "
                      onClick={()=>

                        updateProduct(
                          product._id
                        )

                      }
                    >

                      Save

                    </button>

                  </>

                  :

                  <>

                    <h2 className="
                      text-2xl
                      font-bold
                    ">

                      {product.title}

                    </h2>


                    <p className="
                      mt-3
                      text-gray-600
                    ">

                      ₹
                      {product.monthlyRent}

                      /

                      {
                        product.rentalType
                      }

                    </p>


                    <p className="
                      mt-2
                      text-sm
                    ">

                      Stock:
                      {" "}

                      {
                        product.remainingStock
                      }

                    </p>


                    <div className="
                      flex
                      gap-3
                      mt-5
                    ">

                      <button
                        className="
                          flex-1
                          bg-blue-500
                          text-white
                          py-3
                          rounded-xl
                        "
                        onClick={() => {

                          setEditingId(
                            product._id
                          );

                          setEditData(
                            product
                          );

                        }}
                      >

                        Edit

                      </button>


                      <button
                        className="
                          flex-1
                          bg-red-500
                          text-white
                          py-3
                          rounded-xl
                        "
                        onClick={()=>

                          deleteProduct(
                            product._id
                          )

                        }
                      >

                        Delete

                      </button>

                    </div>

                  </>

                }

              </div>

            </div>

          ))

        }

      </div>

    </div>
  );
}

export default MyProducts;