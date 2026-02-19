import React from 'react'
import { Box } from 'lucide-react'
import Button from './Button';
import { useOutletContext } from 'react-router';


const Navbar = () => {
    const { isSignedIn, userName, signIn, signOut } = useOutletContext<AuthContext>()
    const handleAuthClick = async () => {
        if (isSignedIn) { //if user sign in succesfully, then this will run
            try {
                await signOut();
            } catch (e) {
                console.error(`Puter Sign Out failed: ${e}`);
            }
            return;
        }

        try { //otherwise this will learn
            await signIn();
        } catch (e) {
            console.error(`Puter Sign In Failed: ${e}`);
        }
    }
    return (
        <header>
            <div className='navbar'>
                <div className='inner'>
                    <div className='left'>
                        <div className='brand'>
                            <Box />
                            <span className=''>
                                Roomify
                            </span>
                        </div>
                        <ul className='links'>
                            <a href="#">Product</a>
                            <a href="#">Pricing</a>
                            <a href="#">Community</a>
                            <a href="#">Enterprise</a>
                        </ul>
                    </div>
                    <div className='actions'>
                        {isSignedIn ? (
                            <>
                                {/* if issignedin is true, this will render  */}
                                <span className='greeting'>
                                    {userName ? `Hi! ${userName}` : 'Signed In'}
                                    {/* means if username exists, display hi username, otherwise show signed in */}
                                </span>
                                <Button size='sm' onClick={handleAuthClick} className='btn'>
                                    Log Out
                                </Button>
                            </>
                        ) : ( //if user is not signed in, show this button
                            <>
                                <Button onClick={handleAuthClick} size='sm' variant='ghost'>
                                    Log In
                                </Button>
                                <a href="#upload" className='cta'>Get Started</a>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Navbar


// --------------------------------------------------------------------------------------------------------

// import { Box } from 'lucide-react'
// import React from 'react'
// import Button from './Button';
// import { useOutletContext } from 'react-router';

//this file includes the navbar, and the login/logout functionality of it.

// const Navbar = () => {
//   const { isSignedIn, username, signIn, signOut } = useOutletContext<AuthContext>()

//   const handleAuthClick = async () => {
//     if (isSignedIn) { //if user sign in succesfully, then this will run
//       try {
//         await signOut();
//       } catch (e) {
//         console.error(`Puter Sign Out failed: ${e}`);
//       }
//       return;
//     }

//     try { //otherwise this will learn
//       await signIn();
//     } catch (e) {
//       console.error(`Puter Sign In Failed: ${e}`);
//     }
//   }
//   return (
//     <header className='navbar'>
//       <nav className='inner'>
//         <div className='left'>
//           <div className='brand'>
//             <Box className='logo' />
//             <span className='name'>Roomify</span>
//           </div>
//           <ul className='links'>
//             <a href='#'>Product</a>
//             <a href='#'>Pricing</a>
//             <a href='#'>Community</a>
//             <a href='#'>Enterprise</a>
//           </ul>
//         </div>
//         <div className='actions'>
//           {isSignedIn ? (
//             <>
//               {/* if issignedin is true, this will render  */}
//               <span className='greeting'>
//                 {username ? `Hi! ${username}` : 'Signed In'}
//                 {/* means is username exists, display hi username, otherwise show signed in */}
//               </span>
//               <Button size='sm' onClick={handleAuthClick} className='btn'>
//                 Log Out
//               </Button>
//             </>
//           ) : ( //if user is not signed in, show this button
//             <>
//               <Button onClick={handleAuthClick} size='sm' variant='ghost'>
//                 Log In
//               </Button>
//               <a href="#upload" className='cta'>Get Started</a>
//             </>
//           )}
//         </div>
//       </nav>
//     </header >
//   )
// }

// export default Navbar