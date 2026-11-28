import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4654 } from '../c46/c4654';
import { Component4655 } from '../c46/c4655';
import { Component4656 } from '../c46/c4656';

interface Item1551<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1551 { Compact, Expanded, Hidden }

export interface Component1551Props extends BaseProps {
  label?: string;
  initialMode?: Mode1551;
  children?: ReactNode;
}

function computeItems1551(seed: number, size: number): Item1551[] {
  const items: Item1551[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 463) % 997 });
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

export function Component1551({ id, depth, className, onSelect, label = 'Component 1551', initialMode = Mode1551.Compact }: Component1551Props) {
  const [mode, setMode] = useState<Mode1551>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1551(463, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1551.Compact ? Mode1551.Expanded : Mode1551.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1551.Hidden) return null;

  return (
    <section className={classNames('component-1551', className, mode === Mode1551.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1551.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4654 id={id + '-4654'} depth={depth + 1} onSelect={onSelect} />
        <Component4655 id={id + '-4655'} depth={depth + 1} onSelect={onSelect} />
        <Component4656 id={id + '-4656'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
