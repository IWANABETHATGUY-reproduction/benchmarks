import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4441 } from '../c44/c4441';
import { Component4442 } from '../c44/c4442';
import { Component4443 } from '../c44/c4443';

interface Item1480<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1480 { Compact, Expanded, Hidden }

export interface Component1480Props extends BaseProps {
  label?: string;
  initialMode?: Mode1480;
  children?: ReactNode;
}

function computeItems1480(seed: number, size: number): Item1480[] {
  const items: Item1480[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 824) % 997 });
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

export function Component1480({ id, depth, className, onSelect, label = 'Component 1480', initialMode = Mode1480.Compact }: Component1480Props) {
  const [mode, setMode] = useState<Mode1480>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1480(824, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1480.Compact ? Mode1480.Expanded : Mode1480.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1480.Hidden) return null;

  return (
    <section className={classNames('component-1480', className, mode === Mode1480.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1480.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4441 id={id + '-4441'} depth={depth + 1} onSelect={onSelect} />
        <Component4442 id={id + '-4442'} depth={depth + 1} onSelect={onSelect} />
        <Component4443 id={id + '-4443'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
