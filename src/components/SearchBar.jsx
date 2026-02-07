import React, { useState } from 'react';

const SearchBar = ({ onSearch }) => {
    const [term, setTerm] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (term.trim()) {
            onSearch(term);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="mb-4">
            <div className="input-group">
                <input
                    type="text"
                    className="form-control"
                    placeholder="Search for movies..."
                    value={term}
                    onChange={(e) => setTerm(e.target.value)}
                />
                <button className="btn btn-primary" type="submit">
                    Search
                </button>
            </div>
        </form>
    );
};

export default SearchBar;
