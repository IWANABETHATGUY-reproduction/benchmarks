import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4948 } from '../c49/c4948';
import { Component4949 } from '../c49/c4949';
import { Component4950 } from '../c49/c4950';

interface Item1649<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1649 { Compact, Expanded, Hidden }

export interface Component1649Props extends BaseProps {
  label?: string;
  initialMode?: Mode1649;
  children?: ReactNode;
}

function computeItems1649(seed: number, size: number): Item1649[] {
  const items: Item1649[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 0) % 997 });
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

export function Component1649({ id, depth, className, onSelect, label = 'Component 1649', initialMode = Mode1649.Compact }: Component1649Props) {
  const [mode, setMode] = useState<Mode1649>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1649(0, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1649.Compact ? Mode1649.Expanded : Mode1649.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1649.Hidden) return null;

  return (
    <section className={classNames('component-1649', className, mode === Mode1649.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1649.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4948 id={id + '-4948'} depth={depth + 1} onSelect={onSelect} />
        <Component4949 id={id + '-4949'} depth={depth + 1} onSelect={onSelect} />
        <Component4950 id={id + '-4950'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
