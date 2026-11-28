import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2113 } from '../c21/c2113';
import { Component2114 } from '../c21/c2114';
import { Component2115 } from '../c21/c2115';

interface Item704<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode704 { Compact, Expanded, Hidden }

export interface Component704Props extends BaseProps {
  label?: string;
  initialMode?: Mode704;
  children?: ReactNode;
}

function computeItems704(seed: number, size: number): Item704[] {
  const items: Item704[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 146) % 997 });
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

export function Component704({ id, depth, className, onSelect, label = 'Component 704', initialMode = Mode704.Compact }: Component704Props) {
  const [mode, setMode] = useState<Mode704>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems704(146, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode704.Compact ? Mode704.Expanded : Mode704.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode704.Hidden) return null;

  return (
    <section className={classNames('component-704', className, mode === Mode704.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode704.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2113 id={id + '-2113'} depth={depth + 1} onSelect={onSelect} />
        <Component2114 id={id + '-2114'} depth={depth + 1} onSelect={onSelect} />
        <Component2115 id={id + '-2115'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
