import React, { useRef, useState } from 'react'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import circle_icon from '../assets/circle.png'
import cross_icon from '../assets/cross.png'
let data =['','','','','','','','','']

function Tictacpage() {


    let [count,setCount] = useState(0);
    let[lock,setLock]=useState(false);
    let [winner, setWinner] = useState('');


    let titleRef = useRef(null)
    let box1 = useRef(null)
    let box2 = useRef(null)
    let box3 = useRef(null)
    let box4 = useRef(null)
    let box5 = useRef(null)
    let box6 = useRef(null)
    let box7 = useRef(null)
    let box8 = useRef(null)
    let box9 = useRef(null)

    let box_array=[box1,box2,box3,box4,box5,box6,box7,box8,box9]
const toggle = (e,num)=>{
   if(lock)
   {
    return 0;
   }
   if(count%2===0)
   {
    e.target.innerHTML=`<img src='${cross_icon}'>`
    data[num]='x';
    setCount(++count)
  }
  else
  {
    e.target.innerHTML=`<img src='${circle_icon}'>`
    data[num]='o';
    setCount(++count)
  }
  checkWin()
}
const checkWin=()=>{
    if(data[0]===data[1]&&data[1]===data[2]&&data[2]!=='')
    {
        won(data[2]);
    }
    else if(data[3]===data[4]&&data[4]===data[5]&&data[5]!=='')
    {
       won(data[5]);
    }
    else if(data[6]===data[7]&&data[7]===data[8]&&data[8]!=='')
    {
       won(data[8]);
    }
    else if(data[0]===data[3]&&data[3]===data[6]&&data[6]!=='')
    {
       won(data[6]);
    }
    else if(data[1]===data[4]&&data[4]===data[7]&&data[7]!=='')
    {
       won(data[7]);
    }
    else if(data[2]===data[5]&&data[5]===data[8]&&data[8]!=='')
    {
       won(data[8]);
    }

    else if(data[0]===data[4]&&data[4]===data[8]&&data[8]!=='')
    {
       won(data[8]);
    }
    else if(data[0]===data[1]&&data[1]===data[2]&&data[2]!=='')
    {
       won(data[2]);
    }
else if(data[2]===data[4]&&data[4]===data[6]&&data[6]!=='')
    {
       won(data[6]);
    }

}
// const won =(winner)=>{
//     setLock(true);
//     if(winner==='x')
//     {
//         titleRef.current.innerHTML = `Congratulations : <img src = ${cross_icon}>wins`
//     }
//     else{
//         titleRef.current.innerHTML = `Congratulations <img src = ${circle_icon}>  wins`
//     }
// }
const won = (player) => {
  setLock(true);
  setWinner(player); // store the winner

  if (player === 'x') {
    titleRef.current.innerHTML = `Congratulations: <img src=${cross_icon} alt="X" width="30" /> wins!`;
  } else {
    titleRef.current.innerHTML = `Congratulations: <img src=${circle_icon} alt="O" width="30" /> wins!`;
  }
};


// const reset =()=>
// {
//     setLock(false);
//     data =['','','','','','','','','']
//     titleRef.current.innerHTML='Tic Tac Toe in <span>React</span>'
//    box_array.map((e)=>{
//     e.current.innerHTML=";"
//    })
// }
const reset = () => {
  setLock(false);
  setWinner(''); // clear winner
  data = ['', '', '', '', '', '', '', '', ''];
  titleRef.current.innerHTML = 'Tic Tac Toe Using <span>React</span>';
  box_array.map((e) => {
    e.current.innerHTML = '';
  });
};


    return (
        <div className='colors'>
            <Typography className='title' align='center' variant='h4' paddingTop={'20px'} marginBottom={'30px'} ref={titleRef}>Tic Tac Toe Using <span>React</span></Typography>

            <Stack className='boxe' direction="column" spacing={1} sx={{ justifyContent: "center", alignItems: "center" }}>


                <Stack direction="row" className='board' spacing={1} sx={{ justifyContent: "center", alignItems: "center", }}>
                    <Box ref={box1}  sx={{ width: 100, height: 100, borderRadius: 1, bgcolor: 'yellow' }} onClick={(e)=>{toggle(e,0)}} >
                    </Box>
                    <Box ref={box2} sx={{ width: 100, height: 100, borderRadius: 1, bgcolor: 'yellow' }} onClick={(e)=>{toggle(e,1)}}>
                    </Box>
                    <Box ref={box3} sx={{ width: 100, height: 100, borderRadius: 1, bgcolor: 'yellow' }} onClick={(e)=>{toggle(e,2)}}>
                    </Box>
                </Stack>

                <Stack className='board' direction="row" spacing={1} sx={{ justifyContent: "center", alignItems: "center", }}>
                    <Box ref={box4} sx={{ width: 100, height: 100, borderRadius: 1, bgcolor: 'yellow' }} onClick={(e)=>{toggle(e,3)}}>
                    </Box>
                    <Box ref={box5} sx={{ width: 100, height: 100, borderRadius: 1, bgcolor: 'yellow' }} onClick={(e)=>{toggle(e,4)}}>
                    </Box>
                    <Box ref={box6} sx={{ width: 100, height: 100, borderRadius: 1, bgcolor: 'yellow' }} onClick={(e)=>{toggle(e,5)}}>
                    </Box>
                </Stack>

                <Stack direction="row" className='board' spacing={1} sx={{ justifyContent: "center", alignItems: "center", }}>
                    <Box ref={box7} sx={{ width: 100, height: 100, borderRadius: 1, bgcolor: 'yellow' }} onClick={(e)=>{toggle(e,6)}}>
                    </Box>
                    <Box ref={box8} sx={{ width: 100, height: 100, borderRadius: 1, bgcolor: 'yellow' }} onClick={(e)=>{toggle(e,7)}}>
                    </Box>
                    <Box ref={box9} sx={{ width: 100, height: 100, borderRadius: 1, bgcolor: 'yellow' }} onClick={(e)=>{toggle(e,8)}}>
                    </Box>
                </Stack>
                <br /> <br />
              <Button variant='contained' onClick={()=>{reset()}}>Reset</Button>
            {/* Player Info Box */}
<Box
  sx={{
    marginTop: 3,
    padding: 2,
    borderRadius: 2,
    bgcolor: 'rgba(255,255,255,0.1)',
    color: 'white',
    width: '300px',
    textAlign: 'center',
    boxShadow: 5,
  }}
>
  <Typography variant="h6" sx={{ mb: 1 }}>
    Player Details
  </Typography>

  <Stack
    direction="row"
    justifyContent="space-around"
    alignItems="center"
    sx={{ mb: 1 }}
  >
    <Box>
      <img src={cross_icon} alt="X" width="30" /> <br />
      <Typography variant="body2">Player 1 (X)</Typography>
    </Box>
    <Box>
      <img src={circle_icon} alt="O" width="30" /> <br />
      <Typography variant="body2">Player 2 (O)</Typography>
    </Box>
  </Stack>

  {winner && (
    <Typography variant="body1" sx={{ mt: 1, color: 'yellow' }}>
      {winner === 'x' ? ' Player 1 Wins!' : ' Player 2 Wins!'}
    </Typography>
  )}
</Box>

            </Stack>

            
        </div>
    )
}

export default Tictacpage
