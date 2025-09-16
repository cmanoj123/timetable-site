document.getElementById('add-task').addEventListener('submit', function(e) {
  e.preventDefault();

  const day = document.getElementById('day').value;
  const subject = document.getElementById('subject').value;
  const time = document.getElementById('time').value;

  const row = document.createElement('tr');
  row.innerHTML = `<td>${day}</td><td>${subject}</td><td>${time}</td>`;
  document.querySelector('#timetable tbody').appendChild(row);

  document.getElementById('day').value = '';
  document.getElementById('subject').value = '';
  document.getElementById('time').value = '';
});