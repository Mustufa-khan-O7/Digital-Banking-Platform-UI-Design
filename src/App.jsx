import Section1 from "./componets/Section1/Section1"
// import Section2 from "./componets/Section2/Section2"

const App = () => {

  const user =[
    {
      img: "https://images.unsplash.com/photo-1571352225753-8be72ff21f7c?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      intro: "Manage your digital banking experience with secure payments, easy transfers, and personalized financial services.",
      tag: "Satisfied"
    },
       {
      img: "https://images.unsplash.com/photo-1688138401821-8e70d16cb1c4?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      intro: "Access smart banking tools to manage business transactions, track payments, and monitor financial growth.",
      tag: "Underserved"
    },
       {
      img: " https://plus.unsplash.com/premium_photo-1664372145173-7a6a0ca70439?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      intro: "Deliver reliable financial solutions, assist customers, and simplify banking operations through modern digital technology.",
      tag: "Underbanked"
    },
        {
      img: "https://images.unsplash.com/photo-1730717646678-0ec88c9b936d?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      intro: "Explore investment opportunities, monitor financial performance, and make informed decisions using secure banking insights.",
      tag: "Underserved"
    },
          {
      img: "https://plus.unsplash.com/premium_photo-1661506520904-365dda2c1bce?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      intro: "Receive payments globally, manage personal finances, and track income through convenient digital banking services.",
      tag: "Independent"
    },
     {
      img: "https://plus.unsplash.com/premium_photo-1661775401262-915aa25e9f44?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      intro: "Learn financial management, make secure online payments, and build better money habits with digital banking.",
      tag: "Prosperous"
    },
     {
      img: "https://images.unsplash.com/photo-1616769364512-1e50e8266907?q=80&w=999&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      intro: "Simplify financial planning, manage business accounts, and handle daily transactions with smart banking solutions.",
      tag: "Empowered"
    }
  ]



  return (
    <div>
    <Section1 user={user} />
    {/* <Section2 /> */}
    </div>
  )
}

export default App
