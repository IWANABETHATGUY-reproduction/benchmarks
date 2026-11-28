import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4111 } from '../c41/c4111';
import { Component4112 } from '../c41/c4112';
import { Component4113 } from '../c41/c4113';

interface Item1370<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1370 { Compact, Expanded, Hidden }

export interface Component1370Props extends BaseProps {
  label?: string;
  initialMode?: Mode1370;
  children?: ReactNode;
}

function computeItems1370(seed: number, size: number): Item1370[] {
  const items: Item1370[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 198) % 997 });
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

export function Component1370({ id, depth, className, onSelect, label = 'Component 1370', initialMode = Mode1370.Compact }: Component1370Props) {
  const [mode, setMode] = useState<Mode1370>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1370(198, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1370.Compact ? Mode1370.Expanded : Mode1370.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1370.Hidden) return null;

  return (
    <section className={classNames('component-1370', className, mode === Mode1370.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1370.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4111 id={id + '-4111'} depth={depth + 1} onSelect={onSelect} />
        <Component4112 id={id + '-4112'} depth={depth + 1} onSelect={onSelect} />
        <Component4113 id={id + '-4113'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
