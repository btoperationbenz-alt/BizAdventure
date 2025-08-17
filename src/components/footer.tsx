import Link from "next/link";

export function Footer() {
    return (
        <footer className="w-full bg-gray-800 text-gray-300 py-12">
            <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
                <div>
                    <h3 className="font-bold text-lg mb-4 text-white">About Wintru</h3>
                    <p className="mb-4">
                        Wintru has always adhered to the principle of user-first and a pragmatic management philosophy. We bring together high-quality talent and elite industry teams to create sports masterpieces, dedicating ourselves to providing every user with a comprehensive, ultimate experience and high-end gaming enjoyment.
                    </p>
                    <p>
                        Wintru has deep cooperative relationships with well-known product suppliers in the industry such as INPLAY MATRIX, Asia Gaming, TC Gaming, and SG-WIN, offering top-quality sports events, live casinos, and hundreds of mini-games, while continuously developing high-quality entertainment products.
                    </p>
                </div>
                <div>
                    <h3 className="font-bold text-lg mb-4 text-white">Wintru Game Projects</h3>
                    <ul className="space-y-2">
                        <li>Wintru SLOT</li>
                        <li>Wintru LIVE</li>
                        <li>Wintru SPORT</li>
                        <li>Wintru OTHER</li>
                    </ul>
                </div>
                <div>
                    <h3 className="font-bold text-lg mb-4 text-white">Contact Us</h3>
                    <p>Address: Champion Parade, Port Moresby, Papua New Guinea</p>
                    <p>Phone: 321 9876</p>
                    <p>Email: btoperation.benz@gmail.com</p>
                    <p className="mt-4">
                        Keyword Search: Wintru, Wintru Sports, Wintru Login, Wintru SLOT, Wintru LIVE, Wintru Free Credit, Wintru app.
                    </p>
                </div>
            </div>
            <div className="container mx-auto mt-8 pt-8 border-t border-gray-700 text-center text-xs">
                <div className="flex justify-center flex-wrap gap-x-4 gap-y-2">
                    <span>Terms of Use</span>
                    <span>Contact Us</span>
                    <span>Privacy Policy</span>
                    <span>Responsible Gaming</span>
                    <span>FAQ</span>
                    <span>Deposit Help</span>
                    <span>Withdrawal Help</span>
                    <span>Online Customer Service</span>
                    <span>Agent Center</span>
                    <span>Mobile App</span>
                    <span>Careers</span>
                    <span>Sitemap</span>
                </div>
            </div>
        </footer>
    )
}
