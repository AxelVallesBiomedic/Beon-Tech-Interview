describe("Restful booker - API Test", () => {

  let authToken;
  let bookingId;

  it("Authentication", () => {

    cy.request({
      method: "POST",
      url: "https://restful-booker.herokuapp.com/auth",
      headers: 
      {
        "Content-Type": "application/json"
      },
      body:
      {
        username: "admin",
        password: "password123"
      }
    }).then((response) => 
      {
        expect(response.status).to.eq(200)
        expect(response.body).to.have.property("token")
        cy.log("Token: " + response.body.token)
        authToken = response.body.token;
      });
  });

  it("Create Booking", () => {

    cy.request({
      method: "POST",
      url: "https://restful-booker.herokuapp.com/booking",
      headers: 
      {
        "Content-Type": "application/json",
        Cookie: "token=" + authToken
      },
      body: 
      {
        "firstname" : "Jim",
        "lastname" : "Brown",
        "totalprice" : 111,
        "depositpaid" : true,
        "bookingdates" : 
        {
          "checkin" : "2018-01-01",
          "checkout" : "2019-01-01"
        },
        "additionalneeds" : "Breakfast"
      }
    }).then((response) => 
      {
        expect(response.status).to.eq(200)
        expect(response.body).to.have.property("bookingid")
        bookingId = response.body.bookingid;
        cy.log("Booking ID: " + bookingId)
      });
  });

  it("Get Booking", () => {

    cy.request({
      method: "GET",
      url: "https://restful-booker.herokuapp.com/booking/" + bookingId,
      headers: 
      {
        "Content-Type": "application/json",
        Cookie: "token=" + authToken
      },
    }).then((response) => 
      {
      cy.log(response.body)
      expect(response.status).to.eq(200)
      });
  });

  it("Update Booking", () => {

    cy.request({
      method: "PUT",
      url: "https://restful-booker.herokuapp.com/booking/" + bookingId,
      headers: 
      {
        "Content-Type": "application/json",
        Cookie: "token=" + authToken
      },
     body: 
     {
        "firstname" : "Jim",
        "lastname" : "Brown",
        "totalprice" : 111,
        "depositpaid" : true,
        "bookingdates" : 
        {
          "checkin" : "2018-01-01",
          "checkout" : "2026-12-12"
        },
        "additionalneeds" : "Breakfast"
      }}).then((response) => 
        {
        expect(response.status).to.eq(200)
        cy.log("Booking Updated")
        expect(response.body.bookingdates.checkout).to.eq("2026-12-12")
        });
  });


    it("Delete Booking", () => {

      cy.request({
        method: "DELETE",
        url: "https://restful-booker.herokuapp.com/booking/" + bookingId,
        headers: 
        {
          "Content-Type": "application/json",
          Cookie: "token=" + authToken
        },
        }).then((response) => 
          {
            expect(response.status).to.be.oneOf([200, 201])
            cy.log("Booking Deleted")
          });
    });

    //Possible next steps:
    // export request values such as url and headersto support for reusability
    // Add more assertions to validate the response body for each request

});