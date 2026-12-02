import styled from 'styled-components';

export const CustomDots = styled.ul`
  position: absolute;
  bottom: -10px;
  transform: translateX(-40%);
  display: flex;
  justify-content: center;
  list-style: none;
  padding: 0;
  margin: 0;
`;

export const DotItem = styled.li`
  margin: 0 5px;
`;

export const DotButton = styled.button`
  font-size: 10px;
  cursor: pointer;
  background: transparent;
  border: 1px solid #ccc;
  border-radius: 3px;
  padding: 2px 6px;
`;
