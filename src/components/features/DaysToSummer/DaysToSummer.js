import React from 'react';
import styles from './DaysToSummers.scss';
import PropTypes from 'prop-types';

const DaysToSummer = ({ days }) => (
  <div className={styles.title}>
    {days > 0 && (
      <span>There are {days} days until summer</span>
    )}

    {(days <= 0 && days != 1) && (
      <span>We have summer!</span>
    )}

    {days == 1 && (
      <span>1 day left until summer</span>
    )}
  </div>
);


DaysToSummer.propTypes = {
  days: PropTypes.number,
};

export default DaysToSummer;
