import React from 'react';
import MDXComponents from '@theme-original/MDXComponents';

export default {
  ...MDXComponents,
  table: (props) => (
    <div className="phpss-table-wrapper">
      <table {...props} />
    </div>
  ),
};
