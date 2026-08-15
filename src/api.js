


 
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics"; 
import { collection,doc, getDoc, getDocs,where,query, getFirestore } from "firebase/firestore/lite"; 

// https://firebase.google.com/docs/web/setup#available-libraries
 
const firebaseConfig = {
  apiKey: "AIzaSyCcReZ2j_0-YTtSvIE4RzWY5xj84eB29uw",
  authDomain: "vanlife-728e9.firebaseapp.com",
  projectId: "vanlife-728e9",
  storageBucket: "vanlife-728e9.firebasestorage.app",
  messagingSenderId: "426880966429",
  appId: "1:426880966429:web:c97318ff1a65a4543e0bf4",
  measurementId: "G-SCJVF9VHG5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

const db=getFirestore(app)
const vansCollectionsRef=collection(db,'vans') 


 const  snapsho=await  getDocs(vansCollectionsRef)


   export async function getVans(){
      const  snapshot= await getDocs(vansCollectionsRef)

      const vans = snapsho.docs.map(doc=>({...doc.data(), id:doc.id}))

    return vans 
   }
 

      export async function getHostVans(hostId){ 

        const q = query(vansCollectionsRef, where("hostId", "==", hostId));

          const hostVan= await getDocs(q) 
 
          return hostVan.docs.map(doc=>({
                id:doc.id, 
               ...doc.data()
          }))
           
      }
 

       export async function getVan(id){

            const vanRef=doc(db,'vans',id )
           const q=query(vanRef,id)
            const van = await getDoc(q)
      
             

            return {
                id:van.id,
                ...van.data()
            }
 
       }
 
 
    const usersRef=collection(db,'users')  

export async function loginUser(){

     const docRef= doc(db,'users','123')
     const user = await getDoc(docRef)

     const data={
         id:user.id,
         ...user.data()
     }

      // if(!user.exists()){
      //    throw{
      //        message:data.message,
      //        statusText:res.statusText,
      //        status:res.status
      //    }
      // }

      return data
}