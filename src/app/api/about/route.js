
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { NextResponse } from "next/server";

//Working With URL Params [ Request ]

// export async function GET (req) {
     
//       const {searchParams} = new URL (req.url)
//       const queryObject = Object.fromEntries(searchParams.entries()); //sob url quary paramatter dor te hole evabe lekte hobe
//       return NextResponse.json ({status:true,mas: queryObject })
// }


//Working With Body [ Request ]

// export async function PUT (req){
//     const bodyjson = await req.json ()
//     const name = bodyjson.name
//     const mobail = bodyjson.mobail
//     const home = bodyjson.home
//     return NextResponse.json ({status:"ok" , name,home,mobail})
// }


//Working With Form Data [ Request ]

// export async function PATCH (req) {

//  const fromData = await req.formData ()
//  const name = fromData.get ('name')
//  const id = fromData.get ('id')
//  const pone= fromData.get ('pone')
//   return NextResponse.json ({status: "ok" ,  pone:pone,name:name, id:id})
// }




//Working With Headers [ Request ]
// export async function DELETE (req) {

//     const headerslist = req.headers; //rabbil sir এর এখানে headers () এভাবে আছে , এটা ভুল, headers এর ফানশন হয়না
//     const token = headerslist.get ('token')
//     return NextResponse.json ({token:token})
// }


//Working With Cookies [ Request ]

// export async function PUT(req) {
    
//     const bal = req.cookies.get ('bal')

//     return NextResponse.json (bal)
// }



//আমারা এখানে রেস্পন্স এ একটা শুদু অ্যাারে ডাটা পাঠাচ্ছি জাস্ট এতুটুকু
// export async function PUT() {
    
//     return NextResponse.json ([

//         {
//              id: 1,
//             name: "anisul islam",
//             email: "golameasim.dev@gmail.com",
//             home: "kushtia",
//         },


        
//         {
//              id: 5,
//             name: "anisul islam",
//             email: "golameasim.dev@gmail.com",
//             home: "kushtia",
//         },
//         {
//              id: 2,
//             name: "anisul islam",
//             email: "golameasim.dev@gmail.com",
//             home: "kushtia",
//         },
//         {
//              id: 14,
//             name: "anisul islam",
//             email: "golameasim.dev@gmail.com",
//             home: "kushtia",
//         },
//         {
//              id: 53,
//             name: "anisul islam",
//             email: "golameasim.dev@gmail.com",
//             home: "kushtia",
//         },
//     ])
// }







// export async function GET(req) {
    
//     return NextResponse.json (
//         {      name:'anisul islam'},
//         {
//             status:200,
      
          
//             headers:{

//                 'token1': 'xyz-11222',
//                 'token': 'kdkf',
//                 'Set-Cookie': 'auth=123; Path=/;' //eta holo special header , eta dile cokie er vitor jabe ,amon ki browser er vitor set hobe
//             }
//         }
//     )
// }





export async function GET(req) {
//   return NextResponse.redirect(new URL("/", req.url)); এভাও কাজ করবে

  redirect ('/')
}
