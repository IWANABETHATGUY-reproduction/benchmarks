import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1888 } from '../c18/c1888';
import { Component1889 } from '../c18/c1889';
import { Component1890 } from '../c18/c1890';

interface Item629<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode629 { Compact, Expanded, Hidden }

export interface Component629Props extends BaseProps {
  label?: string;
  initialMode?: Mode629;
  children?: ReactNode;
}

function computeItems629(seed: number, size: number): Item629[] {
  const items: Item629[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 689) % 997 });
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

export function Component629({ id, depth, className, onSelect, label = 'Component 629', initialMode = Mode629.Compact }: Component629Props) {
  const [mode, setMode] = useState<Mode629>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems629(689, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode629.Compact ? Mode629.Expanded : Mode629.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode629.Hidden) return null;

  return (
    <section className={classNames('component-629', className, mode === Mode629.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode629.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1888 id={id + '-1888'} depth={depth + 1} onSelect={onSelect} />
        <Component1889 id={id + '-1889'} depth={depth + 1} onSelect={onSelect} />
        <Component1890 id={id + '-1890'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
