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
                    <Link href="#" className="hover:text-white">Terms of Use</Link>
                    <Link href="#" className="hover:text-white">Contact Us</Link>
                    <Link href="#" className="hover:text-white">Privacy Policy</Link>
                    <Link href="#" className="hover:text-white">Responsible Gaming</Link>
                    <Link href="#" className="hover:text-white">FAQ</Link>
                    <Link href="/help-center" className="hover:text-white">Deposit Help</Link>
                    <Link href="/help-center" className="hover:text-white">Withdrawal Help</Link>
                    <Link href="#" className="hover:text-white">Online Customer Service</Link>
                    <Link href="#" className="hover:text-white">Agent Center</Link>
                    <Link href="#" className="hover:text-white">Mobile App</Link>
                    <Link href="/careers" className="hover:text-white">Careers</Link>
                    <Link href="#" className="hover:text-white">Sitemap</Link>
                </div>
            </div>
        </footer>
    )
}
