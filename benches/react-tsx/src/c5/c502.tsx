import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1507 } from '../c15/c1507';
import { Component1508 } from '../c15/c1508';
import { Component1509 } from '../c15/c1509';

interface Item502<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode502 { Compact, Expanded, Hidden }

export interface Component502Props extends BaseProps {
  label?: string;
  initialMode?: Mode502;
  children?: ReactNode;
}

function computeItems502(seed: number, size: number): Item502[] {
  const items: Item502[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 986) % 997 });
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

export function Component502({ id, depth, className, onSelect, label = 'Component 502', initialMode = Mode502.Compact }: Component502Props) {
  const [mode, setMode] = useState<Mode502>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems502(986, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode502.Compact ? Mode502.Expanded : Mode502.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode502.Hidden) return null;

  return (
    <section className={classNames('component-502', className, mode === Mode502.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode502.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1507 id={id + '-1507'} depth={depth + 1} onSelect={onSelect} />
        <Component1508 id={id + '-1508'} depth={depth + 1} onSelect={onSelect} />
        <Component1509 id={id + '-1509'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
