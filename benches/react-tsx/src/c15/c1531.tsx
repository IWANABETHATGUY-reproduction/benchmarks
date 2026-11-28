import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4594 } from '../c45/c4594';
import { Component4595 } from '../c45/c4595';
import { Component4596 } from '../c45/c4596';

interface Item1531<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1531 { Compact, Expanded, Hidden }

export interface Component1531Props extends BaseProps {
  label?: string;
  initialMode?: Mode1531;
  children?: ReactNode;
}

function computeItems1531(seed: number, size: number): Item1531[] {
  const items: Item1531[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 96) % 997 });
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

export function Component1531({ id, depth, className, onSelect, label = 'Component 1531', initialMode = Mode1531.Compact }: Component1531Props) {
  const [mode, setMode] = useState<Mode1531>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1531(96, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1531.Compact ? Mode1531.Expanded : Mode1531.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1531.Hidden) return null;

  return (
    <section className={classNames('component-1531', className, mode === Mode1531.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1531.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4594 id={id + '-4594'} depth={depth + 1} onSelect={onSelect} />
        <Component4595 id={id + '-4595'} depth={depth + 1} onSelect={onSelect} />
        <Component4596 id={id + '-4596'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
