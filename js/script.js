const check = document.querySelector('#check');
const btn = document.querySelector('#btn')
const change = () =>{
  //  if(check.checked===true){
  //   btn.disabled = false
  //  }else{
  //   btn.disabled = true
  //  };

  btn.disabled = !check.checked;
};
check.addEventListener('change',change);