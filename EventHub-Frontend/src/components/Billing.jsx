
const Billing = () => {
  return (
    <div>
        <div>
            <h1>Billing Details</h1>
            <div>
                <p>Full Name</p>
                <input type="text" placeholder="Enter Your FullName" />
                <p>Email</p>
                <input type="text" placeholder="Enter Your Email"/>
                <p>Phone Number</p>
                <input type="text" placeholder="Enter Your Number"/>
            </div>
            <hr />
            <div>
                <h1>Payment Method</h1>
                
            </div>
        </div>
        <div>
            <h1>Order Summary</h1>
            <div>
                <img src="" alt="" />
                <h3>Neon Nights Music Festival</h3>
                <p>Nov 15 - Nov 15, 2026</p>
            </div>
            <div>
            <p>Grand Admission x 1</p>
            <p>999</p>
            </div>
            <hr />
            <div>
                <div>
                    <p>Subtotal</p>
                    <p>1000</p>
                </div>
                <div>
                   <p>Convenience Fee</p> 
                   <p>49</p>
                </div>
                <div>
                    <p>Total</p>
                    <h3>1048</h3>
                </div>
                <button>Pay 1048</button>
            </div>
        </div>
    </div>
  )
}

export default Billing