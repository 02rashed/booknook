import React from 'react';
import Link from 'next/link';

const Signup = () => {

    return (
        <Link href="/signup">
            <div>
                <button className="btn btn-primary">Sign Up</button>
            </div>
        </Link>
    );
};

export default Signup;