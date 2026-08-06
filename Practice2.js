

function calculateprice(vehiclesize, servicetype) {

  let finalprice = 0

  switch (servicetype) {
    case "wash":
      finalprice = 10;
      break;

    case "detailing":
      finalprice = 20;
      break;

    case "polished":
      finalprice = 30;
      break;

    default:
      console.log("Invalid Service");
  }

  if (vehiclesize === "small") {
    finalprice = finalprice + 10;
  }

  else if (vehiclesize === "medium") {
    finalprice = finalprice + 20;
  }

  else if (vehiclesize === "large") {
    finalprice = finalprice + 30;
  }

  else {
    console.log("Invalid size");
  }

  return "your total price will be: " + finalprice +"$";
}

console.log(calculateprice("small", "wash"));

