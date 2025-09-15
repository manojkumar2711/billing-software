import React, { useEffect, useState } from "react";
import Service from "../function/service";
import PrintBill from "../bill/printBill";

import '../../css/ui.css';

function Home() {
  const [BillDataBase, setBillDataBase] = useState();
  const [totalPrice , setTotalPrice] = useState(0);
  const [todaySell , setTodaySell] = useState(0); 


   useEffect(() => {
    const storedData = localStorage.getItem('BillDataBase');

    if (storedData) {
      const parsedData = JSON.parse(storedData);
      setBillDataBase(parsedData);

      const total = parsedData.reduce((sum, item) => sum + item.price, 0);
      setTotalPrice(total);

      console.log('Calculated total:', total);
    }
  }, []);





  return (
    <>

      <div className="container-fluid py-4  p-1" >


     


          <h1>Home</h1>
          <div class="row">
            <div class="col-xl-3 col-sm-6 mb-xl-0 mb-4">
              <div class="card">
                <div class="card-body p-3">
                  <div class="row">
                    <div class="col-8">
                      <div class="numbers">
                        <p class="text-sm mb-0 text-capitalize font-weight-bold">Today's Money</p>
                        <h5 class="font-weight-bolder mb-0">
                          $53,000
                          <span class="text-success text-sm font-weight-bolder">+55%</span>
                        </h5>
                      </div>
                    </div>
                    <div class="col-4 text-end">
                      <div class="icon icon-shape bg-gradient-primary shadow text-center border-radius-md">
                        <i class="ni ni-money-coins text-lg opacity-10" aria-hidden="true"></i>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="col-xl-3 col-sm-6 mb-xl-0 mb-4">
              <div class="card">
                <div class="card-body p-3">
                  <div class="row">
                    <div class="col-8">
                      <div class="numbers">
                        <p class="text-sm mb-0 text-capitalize font-weight-bold">Today's Users</p>
                        <h5 class="font-weight-bolder mb-0">
                          2,300
                          <span class="text-success text-sm font-weight-bolder">+3%</span>
                        </h5>
                      </div>
                    </div>
                    <div class="col-4 text-end">
                      <div class="icon icon-shape bg-gradient-primary shadow text-center border-radius-md">
                        <i class="ni ni-world text-lg opacity-10" aria-hidden="true"></i>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="col-xl-3 col-sm-6 mb-xl-0 mb-4">
              <div class="card">
                <div class="card-body p-3">
                  <div class="row">
                    <div class="col-8">
                      <div class="numbers">
                        <p class="text-sm mb-0 text-capitalize font-weight-bold">New Clients</p>
                        <h5 class="font-weight-bolder mb-0">
                          +3,462
                          <span class="text-danger text-sm font-weight-bolder">-2%</span>
                        </h5>
                      </div>
                    </div>
                    <div class="col-4 text-end">
                      <div class="icon icon-shape bg-gradient-primary shadow text-center border-radius-md">
                        <i class="ni ni-paper-diploma text-lg opacity-10" aria-hidden="true"></i>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="col-xl-3 col-sm-6">
              <div class="card">
                <div class="card-body p-3">
                  <div class="row">
                    <div class="col-8">
                      <div class="numbers">
                        <p class="text-sm mb-0 text-capitalize font-weight-bold">Total Sales</p>
                        <h5 class="font-weight-bolder mb-0">
                         ₹{totalPrice}
                          <span class="text-success text-sm font-weight-bolder"> +5% </span>
                        </h5>
                      </div>
                    </div>
                    <div class="col-4 text-end">
                      <div class="icon icon-shape bg-gradient-primary shadow text-center border-radius-md">
                        <i class="ni ni-cart text-lg opacity-10" aria-hidden="true"></i>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="row mt-4">
            <div class="col-lg-7 mb-lg-0 mb-4">
              <div class="card">
                <div class="card-body p-3">
                  <div class="row">
                    <div class="col-lg-6">
                      <div class="d-flex flex-column h-100">
                        <p class="mb-1 pt-2 text-bold">Built by developers</p>
                        <h5 class="font-weight-bolder">Soft UI Dashboard</h5>
                        <p class="mb-5">From colors, cards, typography to complex elements, you will find the full documentation.</p>
                        <a class="text-body text-sm font-weight-bold mb-0 icon-move-right mt-auto" href="javascript:;">
                          Read More
                          <i class="fas fa-arrow-right text-sm ms-1" aria-hidden="true"></i>
                        </a>
                      </div>
                    </div>
                    <div class="col-lg-5 ms-auto text-center mt-5 mt-lg-0">
                      <div class="bg-gradient-primary border-radius-lg h-100">
                        <img src="../assets/img/shapes/waves-white.svg" class="position-absolute h-100 w-50 top-0 d-lg-block d-none" alt="waves" />
                        <div class="position-relative d-flex align-items-center justify-content-center h-100">
                          <img class="w-100 position-relative z-index-2 pt-4" src="../assets/img/illustrations/rocket-white.png" alt="rocket" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="col-lg-5">
              <div class="card h-100 p-3">
                <div class="overflow-hidden position-relative border-radius-lg bg-cover h-100" style={{ backgroundImage: "url('../assets/img/ivancik.jpg')" }}>
                  <span class="mask bg-gradient-dark"></span>
                  <div class="card-body position-relative z-index-1 d-flex flex-column h-100 p-3">
                    <h5 class="text-white font-weight-bolder mb-4 pt-2">Work with the rockets</h5>
                    <p class="text-white">Wealth creation is an evolutionarily recent positive-sum game. It is all about who take the opportunity first.</p>
                    <a class="text-white text-sm font-weight-bold mb-0 icon-move-right mt-auto" href="javascript:;">
                      Read More
                      <i class="fas fa-arrow-right text-sm ms-1" aria-hidden="true"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>


          </div>



          <div class="row mt-4">
            <div class="col-lg-5 mb-lg-0 mb-4">
              <div class="card z-index-2">
                <div class="card-body p-3">
                  <div class="bg-gradient-dark border-radius-lg py-3 pe-1 mb-3">
                    <div class="chart">
                      <canvas id="chart-bars" class="chart-canvas" height="170" width="317" style={{ display: "block", boxSizing: "border-box", width: "472.5px", height: "297.2px" }}></canvas>
                    </div>
                  </div>
                  <h6 class="ms-2 mt-4 mb-0"> Active Users </h6>
                  <p class="text-sm ms-2"> (<span class="font-weight-bolder">+23%</span>) than last week </p>
                  <div class="container border-radius-lg">
                    <div class="row">
                      <div class="col-3 py-3 ps-0">
                        <div class="d-flex mb-2">
                          <div class="icon icon-shape icon-xxs shadow border-radius-sm bg-gradient-primary text-center me-2 d-flex align-items-center justify-content-center">

                          </div>
                          <p class="text-xs mt-1 mb-0 font-weight-bold">Users</p>
                        </div>
                        <h4 class="font-weight-bolder">36K</h4>
                        <div class="progress w-75">
                          <div class="progress-bar bg-dark w-60" role="progressbar" aria-valuenow="60" aria-valuemin="0" aria-valuemax="100"></div>
                        </div>
                      </div>
                      <div class="col-3 py-3 ps-0">
                        <div class="d-flex mb-2">
                          <div class="icon icon-shape icon-xxs shadow border-radius-sm bg-gradient-info text-center me-2 d-flex align-items-center justify-content-center">

                          </div>
                          <p class="text-xs mt-1 mb-0 font-weight-bold">Clicks</p>
                        </div>
                        <h4 class="font-weight-bolder">2m</h4>
                        <div class="progress w-75">
                          <div class="progress-bar bg-dark w-90" role="progressbar" aria-valuenow="90" aria-valuemin="0" aria-valuemax="100"></div>
                        </div>
                      </div>
                      <div class="col-3 py-3 ps-0">
                        <div class="d-flex mb-2">
                          <div class="icon icon-shape icon-xxs shadow border-radius-sm bg-gradient-warning text-center me-2 d-flex align-items-center justify-content-center">

                          </div>
                          <p class="text-xs mt-1 mb-0 font-weight-bold">Sales</p>
                        </div>
                        <h4 class="font-weight-bolder">435$</h4>
                        <div class="progress w-75">
                          <div class="progress-bar bg-dark w-30" role="progressbar" aria-valuenow="30" aria-valuemin="0" aria-valuemax="100"></div>
                        </div>
                      </div>
                      <div class="col-3 py-3 ps-0">
                        <div class="d-flex mb-2">
                          <div class="icon icon-shape icon-xxs shadow border-radius-sm bg-gradient-danger text-center me-2 d-flex align-items-center justify-content-center">

                          </div>
                          <p class="text-xs mt-1 mb-0 font-weight-bold">Items</p>
                        </div>
                        <h4 class="font-weight-bolder">43</h4>
                        <div class="progress w-75">
                          <div class="progress-bar bg-dark w-50" role="progressbar" aria-valuenow="50" aria-valuemin="0" aria-valuemax="100"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="col-lg-7">
              <div class="card z-index-2">
                <div class="card-header pb-0">
                  <h6>Sales overview</h6>
                  <p class="text-sm">
                    <i class="fa fa-arrow-up text-success" aria-hidden="true"></i>
                    <span class="font-weight-bold">4% more</span> in 2021
                  </p>
                </div>
                <div class="card-body p-3">
                  <div class="chart">
                    <canvas id="chart-line" class="chart-canvas" height="297" width="472" style={{ display: "block", boxSizing: "border-box", width: "472.5px", height: "297.2px" }}></canvas>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>


     
    </>
  );
}
export default Home;