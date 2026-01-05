import { supabase } from "@/utils/supabase";

export default async function handler(req, res) {
  let { data: customers, error } = await supabase.from("customers").select("*");
  //   if (req.method === 'POST') {
  //     // Process a POST request
  //   } else {
  //     // Handle any other HTTP method
  //   }
  console.log("name:", customers);
  return res.status(200).json(customers);
}
