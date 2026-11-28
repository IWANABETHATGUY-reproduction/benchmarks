import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1864 } from '../c18/c1864';
import { Component1865 } from '../c18/c1865';
import { Component1866 } from '../c18/c1866';

interface Item621<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode621 { Compact, Expanded, Hidden }

export interface Component621Props extends BaseProps {
  label?: string;
  initialMode?: Mode621;
  children?: ReactNode;
}

function computeItems621(seed: number, size: number): Item621[] {
  const items: Item621[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 117) % 997 });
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

export function Component621({ id, depth, className, onSelect, label = 'Component 621', initialMode = Mode621.Compact }: Component621Props) {
  const [mode, setMode] = useState<Mode621>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems621(117, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode621.Compact ? Mode621.Expanded : Mode621.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode621.Hidden) return null;

  return (
    <section className={classNames('component-621', className, mode === Mode621.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode621.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1864 id={id + '-1864'} depth={depth + 1} onSelect={onSelect} />
        <Component1865 id={id + '-1865'} depth={depth + 1} onSelect={onSelect} />
        <Component1866 id={id + '-1866'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
