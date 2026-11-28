import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4621 } from '../c46/c4621';
import { Component4622 } from '../c46/c4622';
import { Component4623 } from '../c46/c4623';

interface Item1540<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1540 { Compact, Expanded, Hidden }

export interface Component1540Props extends BaseProps {
  label?: string;
  initialMode?: Mode1540;
  children?: ReactNode;
}

function computeItems1540(seed: number, size: number): Item1540[] {
  const items: Item1540[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 626) % 997 });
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

export function Component1540({ id, depth, className, onSelect, label = 'Component 1540', initialMode = Mode1540.Compact }: Component1540Props) {
  const [mode, setMode] = useState<Mode1540>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1540(626, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1540.Compact ? Mode1540.Expanded : Mode1540.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1540.Hidden) return null;

  return (
    <section className={classNames('component-1540', className, mode === Mode1540.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1540.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4621 id={id + '-4621'} depth={depth + 1} onSelect={onSelect} />
        <Component4622 id={id + '-4622'} depth={depth + 1} onSelect={onSelect} />
        <Component4623 id={id + '-4623'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
