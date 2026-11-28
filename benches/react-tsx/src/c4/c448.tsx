import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1345 } from '../c13/c1345';
import { Component1346 } from '../c13/c1346';
import { Component1347 } from '../c13/c1347';

interface Item448<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode448 { Compact, Expanded, Hidden }

export interface Component448Props extends BaseProps {
  label?: string;
  initialMode?: Mode448;
  children?: ReactNode;
}

function computeItems448(seed: number, size: number): Item448[] {
  const items: Item448[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 748) % 997 });
  }
  return items;
}

function statusLabel(status: Status): string {
  switch (status) {
    case Status.Idle: return 'Idle';
    case Status.Loading: return 'Loading…';
    case Status.Ready: return 'Ready';
    case Status.Error: return 'Error';
    default: return assertNever(status);
  }
}

export function Component448({ id, depth, className, onSelect, label = 'Component 448', initialMode = Mode448.Compact }: Component448Props) {
  const [mode, setMode] = useState<Mode448>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems448(748, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode448.Compact ? Mode448.Expanded : Mode448.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode448.Hidden) return null;

  return (
    <section className={classNames('component-448', className, mode === Mode448.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode448.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1345 id={id + '-1345'} depth={depth + 1} onSelect={onSelect} />
        <Component1346 id={id + '-1346'} depth={depth + 1} onSelect={onSelect} />
        <Component1347 id={id + '-1347'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
