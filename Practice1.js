function loadbarbell(start, limit){

  if (start > limit){
    return 0;
  }

  else {
    console.log(start + "kg")
    loadbarbell(start + 20, limit)
  }
}

loadbarbell (20,100)

