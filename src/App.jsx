function App() {
  var nev = "TeGergő"
  const szulinap = {
    ev: 2000,
    ho: "február",
    nap: 2
  }

  const getFavColor = () => "zöld";

  
  return (
    <>
      <h1>Első rész</h1>
      <p>Szia</p>
      <p>Az én nevem fogyatékos {nev}</p>
      <p>Én {szulinap.ev} év {szulinap.ho} hónapban, {szulinap.nap} .án születtem</p>
      <p>A kedvenc szinem a {getFavColor}</p>
    </>
  )
}

export default App
