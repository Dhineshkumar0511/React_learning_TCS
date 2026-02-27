import AppBar from /
const App=()=>
{
  return(
    <div>
     <AppBar title={'head'}/>
     <div style={{position: "fixed", bottom: 0}}>
      <AppBar title={'foot'}  />
     </div>
    </div>
  )
}

export default App;