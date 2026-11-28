import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4708 } from '../c47/c4708';
import { Component4709 } from '../c47/c4709';
import { Component4710 } from '../c47/c4710';

interface Item1569<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1569 { Compact, Expanded, Hidden }

export interface Component1569Props extends BaseProps {
  label?: string;
  initialMode?: Mode1569;
  children?: ReactNode;
}

function computeItems1569(seed: number, size: number): Item1569[] {
  const items: Item1569[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 838) % 997 });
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

export function Component1569({ id, depth, className, onSelect, label = 'Component 1569', initialMode = Mode1569.Compact }: Component1569Props) {
  const [mode, setMode] = useState<Mode1569>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1569(838, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1569.Compact ? Mode1569.Expanded : Mode1569.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1569.Hidden) return null;

  return (
    <section className={classNames('component-1569', className, mode === Mode1569.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1569.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4708 id={id + '-4708'} depth={depth + 1} onSelect={onSelect} />
        <Component4709 id={id + '-4709'} depth={depth + 1} onSelect={onSelect} />
        <Component4710 id={id + '-4710'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
