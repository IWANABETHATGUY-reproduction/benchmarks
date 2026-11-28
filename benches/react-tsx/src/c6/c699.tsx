import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2098 } from '../c20/c2098';
import { Component2099 } from '../c20/c2099';
import { Component2100 } from '../c21/c2100';

interface Item699<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode699 { Compact, Expanded, Hidden }

export interface Component699Props extends BaseProps {
  label?: string;
  initialMode?: Mode699;
  children?: ReactNode;
}

function computeItems699(seed: number, size: number): Item699[] {
  const items: Item699[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 495) % 997 });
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

export function Component699({ id, depth, className, onSelect, label = 'Component 699', initialMode = Mode699.Compact }: Component699Props) {
  const [mode, setMode] = useState<Mode699>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems699(495, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode699.Compact ? Mode699.Expanded : Mode699.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode699.Hidden) return null;

  return (
    <section className={classNames('component-699', className, mode === Mode699.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode699.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2098 id={id + '-2098'} depth={depth + 1} onSelect={onSelect} />
        <Component2099 id={id + '-2099'} depth={depth + 1} onSelect={onSelect} />
        <Component2100 id={id + '-2100'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
