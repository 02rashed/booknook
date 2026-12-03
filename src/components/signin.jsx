import React from 'react';
import Link from 'next/link';

const Signin = () => {
    return (
        <div>
        <Link href="/signin">
          <button className="btn btn-primary">
            Sign In
          </button>
        </Link>
        </div>
    );
};

export default Signin;